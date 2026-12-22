#!/bin/sh
# Solo producción aplica migraciones: una vista previa no debe cambiar la base.
# Si la base tiene tablas de la versión anterior, Prisma se detiene (P3005) y
# Vercel conserva el despliegue que ya estaba en línea.
set -e
if [ "$VERCEL_ENV" = "production" ]; then
  : "${DATABASE_URL:?Falta en Vercel}" "${BETTER_AUTH_SECRET:?Falta en Vercel}" "${BETTER_AUTH_URL:?Falta en Vercel}"
  # La versión en línea puede tener ocupadas todas las conexiones; se liberan en unos minutos.
  intento=1
  until npx prisma migrate deploy; do
    [ "$intento" -lt 8 ] || exit 1
    intento=$((intento + 1))
    sleep "${ESPERA_MIGRACION:-30}"
  done
fi
npm run build
