# Arquitectura

Cómo funciona Tensor Station por dentro. Para instalarlo y publicarlo, consulta el [README](../README.md).

## Tecnología

| Pieza | Uso |
| --- | --- |
| Next.js 16 y React 19 | Páginas y acciones de servidor en una sola aplicación |
| PostgreSQL en Supabase | Datos. La aplicación entra solo por Prisma, no por la API de Supabase |
| Prisma 7 | Esquema, migraciones y consultas |
| Better Auth | Cuentas con correo y contraseña, sesiones y límite de intentos |
| Zod | Validación de todo lo que llega del navegador |
| Resend (opcional) | Confirmaciones de cita y recuperación de contraseña |
| Vercel y GitHub Actions | Publicación y pruebas |

## Recorrido de una operación

1. La página o acción llama a `requireBusiness()` (`src/lib/session.ts`), que obtiene el negocio de la sesión.
2. La acción (`src/app/dashboard/actions.ts`) convierte el formulario en datos y llama a una función de `src/server/`.
3. Esa función valida con Zod, aplica las reglas y guarda dentro de una transacción.
4. `run()` (`src/lib/actions.ts`) convierte los errores esperados en un mensaje para el usuario.

La reserva pública es la única operación sin sesión: obtiene el negocio de la dirección (`/mi-negocio/reserva`).

## Modelo de datos

El esquema completo está en `prisma/schema.prisma`.

### Conceptos

Todo lo que el negocio compra, trabaja o vende es un `Item`. Su tipo decide dónde aparece:

| Sección | Tipos | Qué exige |
| --- | --- | --- |
| Insumos | Material, mano de obra, equipo | Nombre, unidad y costo |
| Productos y servicios | Producto, servicio | Nombre, y unidad (producto) o precio (servicio) |

- `ItemCost` guarda cada costo como se pagó: un monto por una cantidad. Los costos anteriores de un insumo se conservan como historial.
- `Recipe` y `RecipeLine` forman la receta de un producto o servicio. Cada línea lleva cantidad, unidad y merma. Un producto puede ser parte de otra receta.
- Al cambiar una receta se crea una versión nueva; solo una está activa.
- Un servicio con duración se puede reservar con cita. Sin ella solo se vende, como un flete.
- Un producto o servicio obtiene su costo de la receta o de un costo capturado, nunca de ambos.

### Unidades

`Unit` es una lista cerrada por negocio. Empieza con gramo, kilogramo, mililitro, litro, minuto, hora y pieza. Una unidad puede equivaler a otra: un kilogramo son 1,000 gramos. Siempre se guarda a un paso de su unidad raíz, así que un costal de 25 kg queda como 25,000 g.

- Una receta puede usar cualquier unidad que comparta raíz con la del insumo.
- El nombre de una unidad siempre se puede cambiar. Su equivalencia no, mientras se use.
- Los servicios no tienen unidad.

### Borrado

Insumos, productos, servicios y unidades se marcan con `deletedAt`. Dejan de aparecer y liberan su nombre, pero las ventas y citas anteriores no cambian. No se puede borrar algo que forma parte de una receta activa, ni una unidad en uso.

### Ventas y dinero

La venta es el registro central. Puede llevar varios productos y servicios; el cliente y la cita son opcionales.

- `SaleLine` congela precio, costo e IVA al vender, y `SaleLineCost` copia de qué se compone ese costo según la receta. Cambiar un costo o una receta después no altera ventas anteriores.
- Si faltaba un costo, se puede volver a calcular desde el detalle de la venta. Solo cambian las líneas que no tenían.
- `Payment` registra cobros, que pueden ser parciales.
- `Expense` distingue gastos fijos (`FIXED`), compras de insumos y sueldos (`INPUT`), y gastos propios de una venta (`SALE`), como un envío o una comisión. Estos últimos cuentan en la fecha de la venta.
- Una venta cancelada se conserva a la vista, pero sale de todos los totales junto con sus cobros y gastos. Su cita queda libre para otra venta.
- El desglose de las ventas anteriores a esta función se reconstruyó en la migración `ventas`, solo cuando la suma coincidía con el costo guardado.

### Reservado o sin uso

- `StockMovement` e `Item.tracksStock` están previstos para el control de existencias. Ninguna pantalla los usa.
- `UnitConversion` y la columna `items.unit` son de la primera versión. Se conservan con los datos anteriores y se pueden eliminar en una migración futura.

## Cálculos

### Costo (`src/server/costing.ts`)

```
consumo      = cantidad / (1 − merma)
costo línea  = consumo × costo unitario del insumo, convertido a su unidad
costo        = suma de las líneas / lo que rinde la receta
```

Las recetas se calculan en cadena. Si falta el costo de un insumo, el resultado es "sin calcular" y no cero. Una receta que terminara siendo insumo de sí misma se rechaza.

### Precio sugerido (`src/lib/pricing.ts`)

El margen deseado es la parte que queda de cada peso cobrado sin IVA, después del costo y del ISR.

| ISR | Precio sin IVA |
| --- | --- |
| No se considera | `costo / (1 − margen)` |
| Sobre lo cobrado (como en RESICO) | `costo / (1 − margen − tasa)` |
| Sobre la ganancia | `costo × (1 − tasa) / (1 − margen − tasa)` |

Si el precio incluye IVA, se agrega al final. Las tasas se configuran por negocio en Ajustes, y cada producto o servicio decide si las aplica. El ISR es una estimación para fijar precios; no aparece en Finanzas.

### Finanzas (`getReport` en `src/server/sales.ts`)

```
utilidad   = ventas − IVA − costo de lo vendido − gastos de cada venta − gastos fijos
caja       = cobros − todos los gastos
por cobrar = saldo de todas las ventas vigentes
```

Las compras de insumos y los sueldos solo afectan la caja, porque su costo ya entra en la utilidad por las recetas. Las ventas sin costo conocido se cuentan aparte para avisar que la utilidad está incompleta.

## Agenda

Una cita ocupa tiempo; no es una venta. Puede ser de un servicio o de otro asunto, como una visita para cotizar. Se termina sin venta, o se registra su venta con el cliente, el servicio y el precio ya puestos.

- El enlace público ofrece horas cada 30 minutos dentro del horario, hasta 90 días adelante, respetando descansos, anticipación mínima y margen entre citas.
- Quien ya tiene 3 citas pendientes no puede reservar otra en línea.
- El dueño puede agendar fuera de horario, pero no encimar citas.
- La base impide citas traslapadas con una restricción (`bookings_no_overlap`), incluso si dos personas reservan al mismo tiempo. Las citas canceladas y las inasistencias liberan su hora.

## Seguridad

- Cada tabla del negocio lleva `businessId`, y las llaves foráneas lo incluyen: la base rechaza mezclar datos de dos negocios.
- RLS está activo en todas las tablas y sin políticas, lo que cierra la API pública de Supabase.
- Los intentos de acceso se limitan y se cuentan en la base, porque cada instancia de Vercel tiene su propia memoria.

`tests/integration/isolation.test.ts` comprueba el aislamiento entre negocios y RLS.

## Conexiones a la base

`DATABASE_URL` apunta al puerto 5432 de Supabase, que admite pocas conexiones y es el que necesitan las migraciones. La aplicación cambia sola al 6543, que las reparte (`src/lib/db.ts`). Si la base no tiene conexiones libres al publicar, `scripts/vercel-build.sh` reintenta la migración durante unos minutos.
