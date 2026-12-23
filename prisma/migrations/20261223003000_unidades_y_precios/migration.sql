-- Todo o nada: Prisma no agrupa los pasos por sí solo.
BEGIN;

-- CreateEnum
CREATE TYPE "IsrBasis" AS ENUM ('INCOME', 'PROFIT');

-- DropIndex
DROP INDEX "items_businessId_name_key";

-- AlterTable
ALTER TABLE "businesses" ADD COLUMN     "isrBasis" "IsrBasis",
ADD COLUMN     "isrPct" DECIMAL(5,2) NOT NULL DEFAULT 0,
ADD COLUMN     "ivaPct" DECIMAL(5,2) NOT NULL DEFAULT 16;

-- AlterTable
ALTER TABLE "item_costs" ADD COLUMN     "amount" DECIMAL(14,2),
ADD COLUMN     "quantity" DECIMAL(18,6);

-- AlterTable
ALTER TABLE "items" ADD COLUMN     "chargesIva" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "considersIsr" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "deletedAt" TIMESTAMPTZ(3),
ADD COLUMN     "marginPct" DECIMAL(5,2),
ADD COLUMN     "unitId" TEXT,
ALTER COLUMN "unit" DROP NOT NULL;

-- AlterTable
ALTER TABLE "recipe_lines" ADD COLUMN     "unitId" TEXT;

-- AlterTable
ALTER TABLE "sale_lines" ADD COLUMN     "ivaPct" DECIMAL(5,2) NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "units" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "baseUnitId" TEXT,
    "factor" DECIMAL(18,6) NOT NULL DEFAULT 1,
    "deletedAt" TIMESTAMPTZ(3),

    CONSTRAINT "units_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "units_businessId_idx" ON "units"("businessId");

-- CreateIndex
CREATE UNIQUE INDEX "units_id_businessId_key" ON "units"("id", "businessId");

-- CreateIndex
CREATE INDEX "items_businessId_idx" ON "items"("businessId");

-- AddForeignKey
ALTER TABLE "units" ADD CONSTRAINT "units_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "businesses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "units" ADD CONSTRAINT "units_baseUnitId_businessId_fkey" FOREIGN KEY ("baseUnitId", "businessId") REFERENCES "units"("id", "businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "items" ADD CONSTRAINT "items_unitId_businessId_fkey" FOREIGN KEY ("unitId", "businessId") REFERENCES "units"("id", "businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recipe_lines" ADD CONSTRAINT "recipe_lines_unitId_businessId_fkey" FOREIGN KEY ("unitId", "businessId") REFERENCES "units"("id", "businessId") ON DELETE RESTRICT ON UPDATE CASCADE;



-- ─── Reglas que Prisma no puede expresar ───────────────────────

-- El nombre se libera al borrar.
CREATE UNIQUE INDEX "items_name_vigente" ON "items" ("businessId", "name") WHERE "deletedAt" IS NULL;
CREATE UNIQUE INDEX "units_name_vigente" ON "units" ("businessId", lower("name")) WHERE "deletedAt" IS NULL;
ALTER TABLE "units" ADD CONSTRAINT "units_valid"
  CHECK ("factor" > 0 AND ("baseUnitId" IS NOT NULL OR "factor" = 1) AND "baseUnitId" IS DISTINCT FROM "id");
ALTER TABLE "item_costs" ADD CONSTRAINT "item_costs_purchase" CHECK ("amount" >= 0 AND "quantity" > 0);
ALTER TABLE "businesses" ADD CONSTRAINT "businesses_taxes"
  CHECK ("ivaPct" >= 0 AND "ivaPct" < 100 AND "isrPct" >= 0 AND "isrPct" < 100);
ALTER TABLE "units" ENABLE ROW LEVEL SECURITY;

-- ─── Datos existentes ──────────────────────────────────────────

-- Unidades iniciales de cada negocio. Las mismas que crea src/server/units.ts.
INSERT INTO "units" ("id", "businessId", "name", "symbol")
SELECT gen_random_uuid()::text, b."id", u.name, u.symbol
FROM "businesses" b, (VALUES ('Gramo', 'g'), ('Mililitro', 'ml'), ('Minuto', 'min'), ('Pieza', 'pza')) AS u(name, symbol);

INSERT INTO "units" ("id", "businessId", "name", "symbol", "baseUnitId", "factor")
SELECT gen_random_uuid()::text, base."businessId", u.name, u.symbol, base."id", u.factor
FROM "units" base
JOIN (VALUES ('Kilogramo', 'kg', 'Gramo', 1000), ('Litro', 'L', 'Mililitro', 1000), ('Hora', 'h', 'Minuto', 60))
  AS u(name, symbol, base, factor) ON u.base = base."name";

-- Algo con receta se prepara, no se compra: es un producto, aunque no se venda.
UPDATE "items" i SET "kind" = 'PRODUCT'
WHERE i."kind" IN ('MATERIAL', 'LABOR', 'EQUIPMENT')
  AND EXISTS (SELECT 1 FROM "recipes" r WHERE r."itemId" = i."id" AND r."isActive");

-- Lo que se escribió a mano pasa a la lista. Los servicios se cuentan por servicio. Un insumo
-- que quedó con "servicio", el valor inicial del formulario, se deja sin unidad para elegirla.
CREATE TEMP TABLE "texto_unidad" ON COMMIT DROP AS
SELECT i."id" AS "itemId", i."businessId", btrim(i."unit") AS texto,
  CASE
    WHEN t.clave IN ('g', 'gr', 'grs', 'gm', 'gramo', 'gramos') THEN 'Gramo'
    WHEN t.clave IN ('kg', 'kgs', 'kilo', 'kilos', 'kilogramo', 'kilogramos') THEN 'Kilogramo'
    WHEN t.clave IN ('ml', 'mls', 'mililitro', 'mililitros') THEN 'Mililitro'
    WHEN t.clave IN ('l', 'lt', 'lts', 'litro', 'litros') THEN 'Litro'
    WHEN t.clave IN ('min', 'mins', 'minuto', 'minutos') THEN 'Minuto'
    WHEN t.clave IN ('h', 'hr', 'hrs', 'hs', 'hora', 'horas') THEN 'Hora'
    WHEN t.clave IN ('pz', 'pza', 'pzas', 'pzs', 'pieza', 'piezas') THEN 'Pieza'
    WHEN t.clave IN ('servicio', 'servicios', '') THEN CASE WHEN i."kind" = 'PRODUCT' THEN 'Pieza' END
    ELSE btrim(i."unit")
  END AS nombre
FROM "items" i, LATERAL (SELECT rtrim(lower(btrim(i."unit")), '.') AS clave) t
WHERE i."kind" <> 'SERVICE' AND i."unit" IS NOT NULL;

INSERT INTO "units" ("id", "businessId", "name", "symbol")
SELECT gen_random_uuid()::text, t."businessId", min(t.nombre), left(min(t.nombre), 12)
FROM "texto_unidad" t
WHERE t.nombre IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM "units" u WHERE u."businessId" = t."businessId" AND lower(u."name") = lower(t.nombre))
GROUP BY t."businessId", lower(t.nombre);

UPDATE "items" i SET "unitId" = u."id"
FROM "texto_unidad" t JOIN "units" u ON u."businessId" = t."businessId" AND lower(u."name") = lower(t.nombre)
WHERE i."id" = t."itemId";

UPDATE "recipe_lines" l SET "unitId" = i."unitId" FROM "items" i WHERE i."id" = l."itemId";

-- Cada costo se muestra como se compró: "$500 por 25000". Solo el vigente usa la presentación guardada.
UPDATE "item_costs" c SET "quantity" = p.factor, "amount" = round(c."unitCost" * p.factor, 2)
FROM (
  SELECT DISTINCT ON (c2."itemId") c2."id", CASE WHEN i."kind" = 'SERVICE' THEN 1 WHEN v."factor" IS NOT NULL THEN v."factor" WHEN c2."unitCost" = round(c2."unitCost", 2) THEN 1 ELSE 1000 END AS factor
  FROM "item_costs" c2 JOIN "items" i ON i."id" = c2."itemId" LEFT JOIN "unit_conversions" v ON v."itemId" = c2."itemId"
  ORDER BY c2."itemId", c2."effectiveFrom" DESC, v."id"
) p
WHERE p."id" = c."id";

COMMIT;
