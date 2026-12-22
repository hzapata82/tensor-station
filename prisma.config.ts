import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // Sin env(): generar el cliente al instalar no debe exigir una base.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
