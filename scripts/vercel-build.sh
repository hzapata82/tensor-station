#!/bin/sh
# Solo producción aplica migraciones: una vista previa no debe cambiar la base.
# Si la base tiene tablas de la versión anterior, Prisma se detiene (P3005) y
# Vercel conserva el despliegue que ya estaba en línea.
set -e
if [ "$VERCEL_ENV" = "production" ]; then
  : "${DATABASE_URL:?Falta en Vercel}" "${BETTER_AUTH_SECRET:?Falta en Vercel}" "${BETTER_AUTH_URL:?Falta en Vercel}"
  npx prisma migrate deploy
fi
npm run build
