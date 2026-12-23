> **Documento histórico.** Describe el prototipo anterior, no el producto actual. Lo vigente está en el [README](../../README.md) y en [arquitectura.md](../arquitectura.md).

# Bug Report - Tensor Station

## Información del Reporte

| Campo | Valor |
|-------|-------|
| **Proyecto** | Tensor Station |
| **Fecha de creación** | 2026-04-08 |
| **Reportado por** | QA Engineer (Henry Zapata) |
| **Versión del software** | 1.0.0 |
| **Entorno** | Desarrollo local (localhost:3002) |

---

## Resumen Ejecutivo

Se encontraron **3 bugs** durante la ejecución de pruebas QA/QC para el módulo de clientes (TC-001 al TC-011). De estos, **2 son de alta severidad** y deben ser resueltos para alcanzar el estado "Investor-Ready".

---

## Bugs Detallados

### BUG-001: No hay validación de email duplicado

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-001 |
| **Módulo** | Clientes (actions/clients.ts) |
| **Severidad** | Alta |
| **Tipo** | Missing Feature |
| **Estado** | ✅ Corregido |

**Descripción:**
Al crear un cliente con un email que ya existe en la base de datos, el sistema lanzaba un error de Prisma pero no había validación previa. Ahora se verifica si el email existe antes de crear el cliente.

**Pasos para reproducir:**
1. Ir a `/dashboard/clientes`
2. Agregar un nuevo cliente con email `test@example.com`
3. Intentar crear otro cliente con el mismo email
4. Observar error en consola o crash silencioso

**Código relevante:**
```typescript
// src/app/dashboard/clientes/actions/clients.ts:63-78
export async function createClient(
  businessId: string,
  data: {
    firstName: string;
    lastName: string;
    email?: string | null;
    // ...
  }
) {
  const client = await prisma.client.create({
    data: { /* ... */ },
  });
  // No hay try-catch ni validación previa
}
```

**Solución sugerida:**
1. Agregar validación previa con `prisma.client.findUnique` antes de crear
2. Agregar try-catch en la acción del servidor
3. Retornar error específico al frontend
4. Mostrar mensaje de error en el modal de creación

---

### BUG-002: Tests E2E fallan por falta de datos en la UI

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-002 |
| **Módulo** | Clientes (page.tsx) |
| **Severidad** | Alta |
| **Tipo** | Test Data Issue |
| **Estado** | ⏳ Pendiente |

**Descripción:**
Los tests E2E de Playwright fallan porque la página de clientes no muestra datos cuando la base de datos está vacía. El panel de detalle del cliente (donde se muestran estadísticas, historial, archivos) solo aparece cuando hay un cliente seleccionado, pero no hay clientes por defecto.

**Tests afectados:**
- TC-007: Verificar sección de tipo de expediente
- TC-008: Verificar que exista historial de servicios
- TC-009: Verificar sección de archivos adjuntos
- TC-010: Verificar botones de acción en panel de cliente

**Pasos para reproducir:**
1. Ejecutar `npm run test:e2e -- --project=chromium`
2. Observar que 6 de 14 tests fallan

**Código relevante:**
```typescript
// src/app/dashboard/clientes/page.tsx:133-135
if (data.length > 0 && !selectedClient) {
  setSelectedClient(data[0] as any);
}
// Si no hay datos, selectedClient permanece null
```

**Solución sugerida:**
1. Crear script de seed para populate de datos de prueba
2. Agregar datos demo en la UI cuando no hay datos reales
3. O usar mock data en los tests E2E

---

### BUG-003: Puerto del servidor variable causa timeout en tests

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-003 |
| **Módulo** | Configuración (playwright.config.ts) |
| **Severidad** | Media |
| **Tipo** | Config Issue |
| **Estado** | ✅ Corregido |

**Descripción:**
El servidor de desarrollo usa puerto 3000 pero cuando está ocupado usa 3002. Los tests E2E tenían timeout porque buscaban en el puerto incorrecto.

**Solución aplicada:**
```typescript
// playwright.config.ts
use: {
  baseURL: 'http://localhost:3002',
}
// ...
webServer: {
  url: 'http://localhost:3002',
  reuseExistingServer: true,
}
```

---

### BUG-004: Servidor se reinicia durante tests E2E causando net::ERR_EMPTY_RESPONSE

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-004 |
| **Módulo** | E2E Tests / Servidor |
| **Severidad** | Alta |
| **Tipo** | Test Infrastructure |
| **Estado** | ⏳ Pendiente |

**Descripción:**
Al ejecutar tests E2E, el servidor de Next.js se reinicia debido a un cambio detectado en `next.config.ts` (opción `ignoreBuildErrors` no reconocida), causando que los tests fallen con `net::ERR_EMPTY_RESPONSE`.

**Error observado:**
```
Error: page.goto: net::ERR_EMPTY_RESPONSE at http://localhost:3002/dashboard/finanzas
```

**Logs del servidor:**
```
⚠️ Found a change in next.config.ts. Restarting the server to apply the changes...
⚠️ Invalid next.config.ts options detected: 
⚠️ Unrecognized key(s) in object: 'ignoreBuildErrors'
```

**Código relevante:**
```typescript
// next.config.ts tiene opciones no válidas que causan reinicio
```

**Solución sugerida:**
1. Revisar y corregir next.config.ts
2. O ejecutar el servidor manualmente antes de los tests
3. Aumentar el timeout de espera del servidor

---

### BUG-005: Error en test E2E - uso incorrecto de async/await

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-005 |
| **Módulo** | Tests E2E (finanzas.spec.ts) |
| **Severidad** | Baja |
| **Tipo** | Test Code Issue |
| **Estado** | ✅ Corregido |

**Descripción:**
El test TC-017 falla porque no se usa correctamente el await en la función count() del locator.

**Error:**
```
Error: received value must be a number or bigint. Received has type: object. Received has value: Promise {}
```

**Solución:**
Cambiar `page.locator(...).count()` a `await page.locator(...).count()`

---

### BUG-006: No existen funciones de Server Actions para gestión de bookings

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-006 |
| **Módulo** | Agenda (actions/availability.ts) |
| **Severidad** | Alta |
| **Tipo** | Missing Feature |
| **Estado** | ✅ Corregido |

**Descripción:**
El módulo de agenda tenía las funciones para calcular disponibilidad pero no tenía funciones para crear/actualizar/cancelar bookings. Ahora se agregaron:
- `createBooking(businessId, data)` - Crea reserva con validación de conflictos
- `updateBookingStatus(bookingId, status)` - Actualiza status del booking
- `cancelBooking(bookingId)` - Cancela una reserva
- Cancelar una reserva (cancelBooking)

**Tests afectados:**
- TC-031: Crear reserva (booking) con servicio seleccionado
- TC-032: Asignar cliente a reserva
- TC-033: Cambiar status de reserva (PENDING → CONFIRMED → COMPLETED)
- TC-034: Cancelar reserva

**Código relevante:**
En `src/app/dashboard/agenda/actions/availability.ts` solo existen funciones de lectura:
- `getBusinessHours`
- `getServiceDuration`
- `getExistingBookings`
- `getAvailableSlots`
- `getWeeklyAvailability`

**Solución sugerida:**
Crear nuevas Server Actions en `availability.ts`:
```typescript
export async function createBooking(businessId: string, data: {...}) {...}
export async function updateBookingStatus(bookingId: string, status: BookingStatus) {...}
export async function cancelBooking(bookingId: string) {...}
```

---

### BUG-007: No existe integración con Notification para confirmar reservas

| Campo | Detalle |
|-------|---------|
| **ID** | BUG-007 |
| **Módulo** | Reservas Públicas |
| **Severidad** | Media |
| **Tipo** | Missing Feature |
| **Estado** | ⏳ Pendiente |

**Descripción:**
Al crear una reserva pública, no se envía confirmación al cliente. La función `createBooking` en `booking.ts` no integra con el sistema de notificaciones.

**Tests afectados:**
- TC-039: Enviar confirmación de reserva

**Código relevante:**
```typescript
// src/app/[businessSlug]/reserva/actions/booking.ts
export async function createBooking(...) {
  // ... crea el booking
  // Falta: enviar notificación por email/whatsapp
  return booking;
}
```

**Solución sugerida:**
Integrar con el modelo Notification existente:
```typescript
await prisma.notification.create({
  data: {
    bookingId: booking.id,
    userId: ..., // cliente
    channel: 'EMAIL',
    type: 'BOOKING_CONFIRMATION',
    // ...
  }
});
```

---

## Issues Menores (No bloqueantes)

### ISSUE-001: Hardcoded businessId

| Campo | Detalle |
|-------|---------|
| **Módulo** | Clientes (page.tsx:69) |
| **Tipo** | Código no dinámico |

El código tiene `const businessId = "demo-business-id"` hardcodeado. Debería obtenerse de la sesión del usuario autenticado.

---

### ISSUE-002: Sin feedback de éxito/error

| Campo | Detalle |
|-------|---------|
| **Módulo** | Global |
| **Tipo** | UX Improvement |

Las acciones de crear/editar/eliminar cliente no muestran mensajes de toast al usuario indicando éxito o fracaso de la operación.

---

## Métricas de Calidad

| Métrica | Objetivo | Actual |
|---------|----------|--------|
| Tests unitarios pasando | 100% | 100% (24/24) |
| Tests E2E pasando | 100% | 57% (8/14) |
| Cobertura de código | >80% | Pendiente |
| Bugs de severidad alta | 0 | 2 |

---

## Recomendaciones de Priorización

### Inmediato (Bloqueante para Investor-Ready)
1. ✅ Corregir BUG-003 (ya hecho)
2. ⏳ Implementar validación de email único (BUG-001)
3. ⏳ Crear datos demo para UI (BUG-002)

### Corto plazo
1. Agregar sistema de toast/notifications
2. Hacer businessId dinámico desde auth
3. Completar tests E2E con datos mock

### Largo plazo
1. 80% coverage de tests
2. Integración continua (CI) con tests automáticos

---

## Historial de Cambios

| Fecha | Cambio | Autor |
|-------|--------|-------|
| 2026-04-08 | Creación inicial del bug report | Henry Zapata |
| 2026-04-08 | Corregido BUG-003 (config de playwright) | Henry Zapata |

---

*Reporte generado por QA Engineer - Tensor Station*
*Fecha: 2026-04-08*