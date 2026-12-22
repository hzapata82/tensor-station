import { expect, it } from "vitest";
import { appConnectionString } from "@/lib/db";

it("usa el reparto por transacción de Supabase y no toca otras bases", () => {
  expect(appConnectionString("postgresql://postgres.abc:x%405432@aws-0-us-east-1.pooler.supabase.com:5432/postgres?a=1")).toBe(
    "postgresql://postgres.abc:x%405432@aws-0-us-east-1.pooler.supabase.com:6543/postgres?a=1",
  );
  const local = "postgresql://postgres:postgres@localhost:5432/tensor";
  expect(appConnectionString(local)).toBe(local);
});
