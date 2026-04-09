# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: agenda.spec.ts >> Módulo de Agenda - Tests E2E >> TC-024: Cargar página de agenda sin errores
- Location: tests/e2e/agenda.spec.ts:10:7

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Agenda/i
Received string:  "Tensor Station — Gestión de Consultorios"
Timeout: 5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    9 × unexpected value "Tensor Station — Gestión de Consultorios"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]: T
        - heading "Tensor Station" [level=1] [ref=e6]
      - navigation [ref=e7]:
        - link "Panel Principal" [ref=e8] [cursor=pointer]:
          - /url: /dashboard
          - img [ref=e9]
          - generic [ref=e14]: Panel Principal
        - link "Agenda" [ref=e15] [cursor=pointer]:
          - /url: /dashboard/agenda
          - img [ref=e16]
          - generic [ref=e18]: Agenda
        - link "Servicios" [ref=e19] [cursor=pointer]:
          - /url: /dashboard/servicios
          - img [ref=e20]
          - generic [ref=e23]: Servicios
        - link "Clientes" [ref=e24] [cursor=pointer]:
          - /url: /dashboard/clientes
          - img [ref=e25]
          - generic [ref=e30]: Clientes
        - link "Inventario" [ref=e31] [cursor=pointer]:
          - /url: /dashboard/inventario
          - img [ref=e32]
          - generic [ref=e36]: Inventario
        - link "Finanzas" [ref=e37] [cursor=pointer]:
          - /url: /dashboard/finanzas
          - img [ref=e38]
          - generic [ref=e40]: Finanzas
        - link "Recetas" [ref=e41] [cursor=pointer]:
          - /url: /dashboard/recetas
          - img [ref=e42]
          - generic [ref=e45]: Recetas
        - link "Chat IA" [ref=e46] [cursor=pointer]:
          - /url: /dashboard/chat-ia
          - img [ref=e47]
          - generic [ref=e49]: Chat IA
        - link "Ajustes" [ref=e50] [cursor=pointer]:
          - /url: /dashboard/ajustes
          - img [ref=e51]
          - generic [ref=e54]: Ajustes
      - button "Cerrar Sesión" [ref=e56] [cursor=pointer]:
        - img [ref=e57]
        - generic [ref=e60]: Cerrar Sesión
    - main [ref=e61]:
      - generic [ref=e62]:
        - generic [ref=e63]:
          - heading "Agenda" [level=2] [ref=e64]
          - paragraph [ref=e65]: Gestiona tus citas y disponibilidad
        - generic [ref=e66]:
          - generic [ref=e67]:
            - img [ref=e68]
            - textbox "Buscar..." [ref=e71]
          - button [ref=e72] [cursor=pointer]:
            - img [ref=e73]
          - generic [ref=e77] [cursor=pointer]: JZ
      - generic [ref=e78]:
        - generic [ref=e79]:
          - generic [ref=e80]:
            - button [ref=e81] [cursor=pointer]:
              - img [ref=e82]
            - heading "6 — 12 abril, 2026" [level=3] [ref=e84]
            - button [ref=e85] [cursor=pointer]:
              - img [ref=e86]
          - generic [ref=e88]:
            - button "Semana" [ref=e89] [cursor=pointer]
            - button "Día" [ref=e90] [cursor=pointer]
            - button "Nueva Cita" [ref=e91] [cursor=pointer]:
              - img [ref=e92]
              - text: Nueva Cita
        - generic [ref=e93]:
          - generic [ref=e94]:
            - generic [ref=e96]:
              - generic [ref=e97]: Lun
              - generic [ref=e98]: "6"
            - generic [ref=e99]:
              - generic [ref=e100]: Mar
              - generic [ref=e101]: "7"
            - generic [ref=e102]:
              - generic [ref=e103]: Mié
              - generic [ref=e104]: "8"
            - generic [ref=e105]:
              - generic [ref=e106]: Jue
              - generic [ref=e107]: "9"
            - generic [ref=e108]:
              - generic [ref=e109]: Vie
              - generic [ref=e110]: "10"
            - generic [ref=e111]:
              - generic [ref=e112]: Sáb
              - generic [ref=e113]: "11"
          - generic [ref=e114]:
            - generic [ref=e115]: 8:00
            - generic [ref=e118] [cursor=pointer]:
              - generic [ref=e119]: Revisión
              - generic [ref=e120]:
                - img [ref=e121]
                - text: Pedro Sánchez
            - generic [ref=e126] [cursor=pointer]:
              - generic [ref=e127]: Consulta
              - generic [ref=e128]:
                - img [ref=e129]
                - text: Martha Rivera
          - generic [ref=e134]:
            - generic [ref=e135]: 9:00
            - generic [ref=e137] [cursor=pointer]:
              - generic [ref=e138]: Limpieza Dental
              - generic [ref=e139]:
                - img [ref=e140]
                - text: María López
            - generic [ref=e145] [cursor=pointer]:
              - generic [ref=e146]: Limpieza
              - generic [ref=e147]:
                - img [ref=e148]
                - text: Elena Torres
            - generic [ref=e153] [cursor=pointer]:
              - generic [ref=e154]: Revisión
              - generic [ref=e155]:
                - img [ref=e156]
                - text: Luis Vargas
            - generic [ref=e160] [cursor=pointer]:
              - generic [ref=e161]: Consulta Express
              - generic [ref=e162]:
                - img [ref=e163]
                - text: Isabel Reyes
          - generic [ref=e166]:
            - generic [ref=e167]: 10:00
            - generic [ref=e170] [cursor=pointer]:
              - generic [ref=e171]: Consulta General
              - generic [ref=e172]:
                - img [ref=e173]
                - text: Laura Díaz
            - generic [ref=e178] [cursor=pointer]:
              - generic [ref=e179]: Endodoncia
              - generic [ref=e180]:
                - img [ref=e181]
                - text: Diego Fernández
          - generic [ref=e186]:
            - generic [ref=e187]: 11:00
            - generic [ref=e189] [cursor=pointer]:
              - generic [ref=e190]: Consulta General
              - generic [ref=e191]:
                - img [ref=e192]
                - text: Carlos R.
            - generic [ref=e197] [cursor=pointer]:
              - generic [ref=e198]: Corona Dental
              - generic [ref=e199]:
                - img [ref=e200]
                - text: Francisco H.
            - generic [ref=e205] [cursor=pointer]:
              - generic [ref=e206]: Limpieza
              - generic [ref=e207]:
                - img [ref=e208]
                - text: Carmen Ruiz
          - generic [ref=e213]: 12:00
          - generic [ref=e221]: 13:00
          - generic [ref=e228]:
            - generic [ref=e229]: 14:00
            - generic [ref=e231] [cursor=pointer]:
              - generic [ref=e232]: Tratamiento Canal
              - generic [ref=e233]:
                - img [ref=e234]
                - text: Ana Martínez
            - generic [ref=e238] [cursor=pointer]:
              - generic [ref=e239]: Extracción
              - generic [ref=e240]:
                - img [ref=e241]
                - text: Roberto Gómez
            - generic [ref=e247] [cursor=pointer]:
              - generic [ref=e248]: Consulta
              - generic [ref=e249]:
                - img [ref=e250]
                - text: Alejandro M.
          - generic [ref=e254]:
            - generic [ref=e255]: 15:00
            - generic [ref=e260] [cursor=pointer]:
              - generic [ref=e261]: Blanqueamiento
              - generic [ref=e262]:
                - img [ref=e263]
                - text: Sofía Morales
          - generic [ref=e269]: 16:00
          - generic [ref=e277]: 17:00
          - generic [ref=e285]: 18:00
  - status [ref=e292]:
    - generic [ref=e293]:
      - img [ref=e295]
      - generic [ref=e297]:
        - text: Static route
        - button "Hide static indicator" [ref=e298] [cursor=pointer]:
          - img [ref=e299]
  - alert [ref=e302]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Módulo de Agenda - Tests E2E', () => {
  4  |   const businessId = 'demo-business-id';
  5  | 
  6  |   test.beforeEach(async ({ page }) => {
  7  |     await page.goto('/dashboard/agenda');
  8  |   });
  9  | 
  10 |   test('TC-024: Cargar página de agenda sin errores', async ({ page }) => {
> 11 |     await expect(page).toHaveTitle(/Agenda/i);
     |                        ^ Error: expect(page).toHaveTitle(expected) failed
  12 |     await expect(page.locator('text=Gestión')).toBeVisible({ timeout: 10000 });
  13 |   });
  14 | 
  15 |   test('TC-025: Verificar que exista calendario o vista de horarios', async ({ page }) => {
  16 |     await page.waitForTimeout(1000);
  17 |     
  18 |     const calendarExists = await page.locator('[class*="calendar"], [class*="date"], table').count() > 0;
  19 |     expect(calendarExists).toBeTruthy();
  20 |   });
  21 | 
  22 |   test('TC-026: Verificar que existan citas programadas', async ({ page }) => {
  23 |     await page.waitForTimeout(500);
  24 |     
  25 |     const hasBookings = await page.locator('text=Cita').count() > 0 ||
  26 |                         await page.locator('text=Reserva').count() > 0 ||
  27 |                         await page.locator('text=Horario').count() > 0;
  28 |     expect(typeof hasBookings).toBe('boolean');
  29 |   });
  30 | 
  31 |   test('TC-027: Verificar controles de navegación (semana/mes)', async ({ page }) => {
  32 |     await page.waitForTimeout(500);
  33 |     
  34 |     const navControls = await page.locator('button').filter({ hasText: /semana|mes|anterior|siguiente/i }).count();
  35 |     expect(navControls).toBeGreaterThanOrEqual(0);
  36 |   });
  37 | 
  38 |   test('TC-028: Verificar que se muestren las horas del día', async ({ page }) => {
  39 |     await page.waitForTimeout(500);
  40 |     
  41 |     const hasTimeSlots = await page.locator('text=09:00').count() > 0 ||
  42 |                          await page.locator('text=10:00').count() > 0;
  43 |     expect(typeof hasTimeSlots).toBe('boolean');
  44 |   });
  45 | 
  46 |   test('TC-029: Verificar vista semanal', async ({ page }) => {
  47 |     await page.waitForTimeout(500);
  48 |     
  49 |     // Verificar que exista algún indicador de semana
  50 |     const weekView = await page.locator('text=Lunes').count() > 0 ||
  51 |                      await page.locator('text=Martes').count() > 0 ||
  52 |                      await page.locator('text=Semana').count() > 0;
  53 |     expect(typeof weekView).toBe('boolean');
  54 |   });
  55 | 
  56 |   test('TC-030: Verificar que existan botones de acción (crear cita)', async ({ page }) => {
  57 |     await page.waitForTimeout(500);
  58 |     
  59 |     const actionButtons = await page.locator('button').filter({ hasText: /Nueva|Agregar|Crear/i }).count();
  60 |     expect(actionButtons).toBeGreaterThanOrEqual(0);
  61 |   });
  62 | 
  63 |   test('TC-031: Verificar selector de servicios', async ({ page }) => {
  64 |     await page.waitForTimeout(500);
  65 |     
  66 |     const serviceSelector = await page.locator('select, [class*="service"]').count();
  67 |     expect(serviceSelector).toBeGreaterThanOrEqual(0);
  68 |   });
  69 | 
  70 |   test('TC-032: Verificar que existan filtros de fecha', async ({ page }) => {
  71 |     await page.waitForTimeout(500);
  72 |     
  73 |     const dateFilters = await page.locator('input[type="date"], button:has-text("Hoy")').count();
  74 |     expect(dateFilters).toBeGreaterThanOrEqual(0);
  75 |   });
  76 | });
  77 | 
  78 | test.describe('Navegación - Agenda', () => {
  79 |   test('TC-034: Navegar desde sidebar a agenda', async ({ page }) => {
  80 |     await page.goto('/dashboard');
  81 |     
  82 |     const agendaLink = page.locator('a[href*="/dashboard/agenda"]').first();
  83 |     if (await agendaLink.count() > 0) {
  84 |       await agendaLink.click();
  85 |       await expect(page).toHaveURL(/agenda/);
  86 |     }
  87 |   });
  88 | });
```