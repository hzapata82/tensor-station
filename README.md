# Tensor Station

Ventas, clientes, costos, agenda y finanzas para negocios que venden productos, servicios o ambos. En línea: https://tensor-station.vercel.app

El modelo de datos, los cálculos y las decisiones técnicas están en [docs/arquitectura.md](docs/arquitectura.md).

- **Reservas:** cada negocio tiene un enlace público (`/mi-negocio/reserva`) que ofrece solo horas libres.
- **Insumos:** materiales, horas-hombre y equipo, siempre con su costo tal como se paga ($500 por 25 kg).
- **Productos y servicios:** en una sola pantalla, lo que se vende, su receta (insumos con cantidades y merma, u otras recetas) y su precio. El precio se sugiere por margen, con IVA e ISR opcionales.
- **Unidades:** una lista por negocio con equivalencias; se puede comprar en kilogramos y usar en gramos.
- **Ventas:** cada venta reúne uno o varios productos y servicios, con cliente y cita opcionales. Su detalle muestra el costo de cada insumo, los gastos propios (envío, comisión), los cobros y cuánto dejó. Precio, costo e IVA quedan congelados al vender.
- **Clientes:** datos, notas y lo que cada uno ha comprado y debe.
- **Agenda:** citas propias o reservadas en línea, de un servicio o de cualquier otro asunto. Una cita solo genera una venta si se registra.
- **Finanzas:** la utilidad y la caja se reportan por separado, y el IVA no cuenta como ganancia.
- **Ajustes:** datos del negocio, horario, tasas de IVA e ISR y contraseña.

Todavía no incluye control de existencias, pagos en línea, WhatsApp ni asistente de IA.

## Desarrollo

Necesitas Node.js 22 y Docker.

```bash
npm ci
cp .env.example .env      # agrega BETTER_AUTH_SECRET
docker compose up -d
npm run db:deploy
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run lint` y `npm run typecheck` | Revisan estilo y tipos |
| `npm test` | Pruebas de negocio contra la base `TEST_DATABASE_URL` |
| `npm run build && npm run test:e2e` | Recorrido completo en el navegador. La primera vez ejecuta `npx playwright install chromium` |
| `npm run db:migrate` | Crea una migración después de cambiar `prisma/schema.prisma` |

## Organización

- `prisma/`: esquema y migraciones. Las reglas que Prisma no expresa, como impedir citas traslapadas, están en SQL dentro de la migración.
- `src/server/`: reglas del negocio. Todas las funciones reciben el negocio y validan sus datos.
- `src/lib/`: sesión, conexión a la base y utilidades de fechas, unidades y precios.
- `src/components/`: formularios y piezas compartidas de la interfaz.
- `src/app/`: páginas y acciones. Las privadas empiezan con `requireBusiness()`, que obtiene el negocio de la sesión.
- `tests/`: pruebas de negocio contra una base real y recorridos en el navegador.
- `docs/arquitectura.md`: cómo funciona por dentro.
- `docs/historico/`: documentos y bocetos del prototipo anterior. Ya no describen el producto.

### Reglas que no hay que romper

1. El identificador del negocio nunca se acepta desde el navegador.
2. Toda relación entre tablas del negocio incluye `businessId` en su llave foránea.
3. Un costo faltante es `null`, nunca cero.
4. Las fechas se guardan en UTC y se calculan en la zona horaria del negocio (`src/lib/time.ts`).
5. Un cambio que altera lo que hace el producto, su modelo de datos o su configuración actualiza este README y `docs/arquitectura.md` en el mismo pull request.

## Producción

Vercel despliega cada cambio de `main` por su cuenta, sin esperar a las pruebas: integra solo con las de GitHub Actions en verde. La compilación de producción aplica las migraciones pendientes.

Configura en Vercel `DATABASE_URL`, `BETTER_AUTH_SECRET` y `BETTER_AUTH_URL`. Para enviar correos agrega `RESEND_API_KEY` y `EMAIL_FROM`.

En Supabase, `DATABASE_URL` es la cadena "Session pooler" (puerto 5432). Las migraciones la usan tal cual; la aplicación cambia sola al puerto 6543, que reparte pocas conexiones entre muchas visitas (`src/lib/db.ts`).

**Primera vez:** usa una base vacía. Si contiene las tablas del prototipo, la migración se detiene sin modificarlas.
