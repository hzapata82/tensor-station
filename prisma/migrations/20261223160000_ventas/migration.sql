-- Todo o nada: Prisma no agrupa los pasos por sí solo.
BEGIN;

-- AlterEnum
ALTER TYPE "ExpenseKind" ADD VALUE 'SALE';

-- AlterTable
ALTER TABLE "bookings" ADD COLUMN     "subject" TEXT,
ALTER COLUMN "itemId" DROP NOT NULL,
ALTER COLUMN "price" DROP NOT NULL;

-- AlterTable
ALTER TABLE "expenses" ADD COLUMN     "saleId" TEXT;

-- AlterTable
ALTER TABLE "sales" ADD COLUMN     "cancelledAt" TIMESTAMPTZ(3),
ADD COLUMN     "notes" TEXT;

-- CreateTable
CREATE TABLE "sale_line_costs" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "saleLineId" TEXT NOT NULL,
    "kind" "ItemKind" NOT NULL,
    "name" TEXT NOT NULL,
    "unit" TEXT,
    "quantity" DECIMAL(18,6) NOT NULL,
    "unitCost" DECIMAL(18,6),

    CONSTRAINT "sale_line_costs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "sale_line_costs_saleLineId_idx" ON "sale_line_costs"("saleLineId");

-- CreateIndex
CREATE INDEX "expenses_saleId_idx" ON "expenses"("saleId");

-- CreateIndex
CREATE UNIQUE INDEX "sale_lines_id_businessId_key" ON "sale_lines"("id", "businessId");

-- AddForeignKey
ALTER TABLE "sale_line_costs" ADD CONSTRAINT "sale_line_costs_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sale_line_costs" ADD CONSTRAINT "sale_line_costs_saleLineId_businessId_fkey" FOREIGN KEY ("saleLineId", "businessId") REFERENCES "sale_lines"("id", "businessId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_saleId_businessId_fkey" FOREIGN KEY ("saleId", "businessId") REFERENCES "sales"("id", "businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- ─── Reglas que Prisma no puede expresar ───────────────────────

ALTER TABLE "bookings" ADD CONSTRAINT "bookings_subject" CHECK ("itemId" IS NOT NULL OR "subject" IS NOT NULL);
ALTER TABLE "sale_line_costs" ENABLE ROW LEVEL SECURITY;

-- ─── Desglose de las ventas anteriores ─────────────────────────
-- Se reconstruye con la receta y los costos vigentes al vender. Solo se guarda si la suma
-- coincide con el costo congelado en la venta: un desglose equivocado sería peor que ninguno.
WITH parts AS (
  SELECT l."id" AS "lineId", l."businessId", l."quantity" AS sold, l."unitCost" AS expected, i."kind", i."name", COALESCE(ru."symbol", iu."symbol") AS unit,
    rl."quantity" / (1 - rl."wastePct" / 100) / r."yieldQty" AS quantity,
    c."unitCost" * COALESCE(ru."factor", 1) / COALESCE(iu."factor", 1) AS cost
  FROM "sale_lines" l
  JOIN "sales" s ON s."id" = l."saleId"
  JOIN LATERAL (
    SELECT * FROM "recipes" WHERE "itemId" = l."itemId" AND "createdAt" <= s."soldAt" ORDER BY "version" DESC LIMIT 1
  ) r ON true
  JOIN "recipe_lines" rl ON rl."recipeId" = r."id"
  JOIN "items" i ON i."id" = rl."itemId"
  LEFT JOIN "units" ru ON ru."id" = rl."unitId"
  LEFT JOIN "units" iu ON iu."id" = i."unitId"
  LEFT JOIN LATERAL (
    SELECT "unitCost" FROM "item_costs" WHERE "itemId" = rl."itemId" AND "effectiveFrom" <= s."soldAt" ORDER BY "effectiveFrom" DESC LIMIT 1
  ) c ON true
  WHERE l."unitCost" IS NOT NULL
), complete AS (
  SELECT "lineId" FROM parts GROUP BY "lineId", expected
  HAVING bool_and(cost IS NOT NULL) AND abs(sum(quantity * cost) - expected) < 0.005
)
INSERT INTO "sale_line_costs" ("id", "businessId", "saleLineId", "kind", "name", "unit", "quantity", "unitCost")
SELECT gen_random_uuid()::text, "businessId", "lineId", "kind", "name", unit, quantity * sold, cost
FROM parts JOIN complete USING ("lineId");

COMMIT;
