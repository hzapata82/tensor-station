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
          - generic [ref=e21]: Agenda
        - link "Servicios" [ref=e22] [cursor=pointer]:
          - /url: /dashboard/servicios
          - img [ref=e23]
          - generic [ref=e26]: Servicios
        - link "Clientes" [ref=e27] [cursor=pointer]:
          - /url: /dashboard/clientes
          - img [ref=e28]
          - generic [ref=e33]: Clientes
        - link "Inventario" [ref=e34] [cursor=pointer]:
          - /url: /dashboard/inventario
          - img [ref=e35]
          - generic [ref=e40]: Inventario
        - link "Finanzas" [ref=e41] [cursor=pointer]:
          - /url: /dashboard/finanzas
          - img [ref=e42]
          - generic [ref=e47]: Finanzas
        - link "Recetas" [ref=e48] [cursor=pointer]:
          - /url: /dashboard/recetas
          - img [ref=e49]
          - generic [ref=e55]: Recetas
        - link "Chat IA" [ref=e56] [cursor=pointer]:
          - /url: /dashboard/chat-ia
          - img [ref=e57]
          - generic [ref=e59]: Chat IA
        - link "Ajustes" [ref=e60] [cursor=pointer]:
          - /url: /dashboard/ajustes
          - img [ref=e61]
          - generic [ref=e64]: Ajustes
      - button "Cerrar Sesión" [ref=e66] [cursor=pointer]:
        - img [ref=e67]
        - generic [ref=e71]: Cerrar Sesión
    - main [ref=e72]:
      - generic [ref=e73]:
        - generic [ref=e74]:
          - heading "Agenda" [level=2] [ref=e75]
          - paragraph [ref=e76]: Gestiona tus citas y disponibilidad
        - generic [ref=e77]:
          - generic [ref=e78]:
            - img [ref=e79]
            - textbox "Buscar..." [ref=e82]
          - button [ref=e83] [cursor=pointer]:
            - img [ref=e84]
          - generic [ref=e88] [cursor=pointer]: JZ
      - generic [ref=e89]:
        - generic [ref=e90]:
          - generic [ref=e91]:
            - button [ref=e92] [cursor=pointer]:
              - img [ref=e93]
            - heading "6 — 12 abril, 2026" [level=3] [ref=e95]
            - button [ref=e96] [cursor=pointer]:
              - img [ref=e97]
          - generic [ref=e99]:
            - button "Semana" [ref=e100] [cursor=pointer]
            - button "Día" [ref=e101] [cursor=pointer]
            - button "Nueva Cita" [ref=e102] [cursor=pointer]:
              - img [ref=e103]
              - text: Nueva Cita
        - generic [ref=e106]:
          - generic [ref=e107]:
            - generic [ref=e109]:
              - generic [ref=e110]: Lun
              - generic [ref=e111]: "6"
            - generic [ref=e112]:
              - generic [ref=e113]: Mar
              - generic [ref=e114]: "7"
            - generic [ref=e115]:
              - generic [ref=e116]: Mié
              - generic [ref=e117]: "8"
            - generic [ref=e118]:
              - generic [ref=e119]: Jue
              - generic [ref=e120]: "9"
            - generic [ref=e121]:
              - generic [ref=e122]: Vie
              - generic [ref=e123]: "10"
            - generic [ref=e124]:
              - generic [ref=e125]: Sáb
              - generic [ref=e126]: "11"
          - generic [ref=e127]:
            - generic [ref=e128]: 8:00
            - generic [ref=e131] [cursor=pointer]:
              - generic [ref=e132]: Revisión
              - generic [ref=e133]:
                - img [ref=e134]
                - text: Pedro Sánchez
            - generic [ref=e139] [cursor=pointer]:
              - generic [ref=e140]: Consulta
              - generic [ref=e141]:
                - img [ref=e142]
                - text: Martha Rivera
          - generic [ref=e147]:
            - generic [ref=e148]: 9:00
            - generic [ref=e150] [cursor=pointer]:
              - generic [ref=e151]: Limpieza Dental
              - generic [ref=e152]:
                - img [ref=e153]
                - text: María López
            - generic [ref=e158] [cursor=pointer]:
              - generic [ref=e159]: Limpieza
              - generic [ref=e160]:
                - img [ref=e161]
                - text: Elena Torres
            - generic [ref=e166] [cursor=pointer]:
              - generic [ref=e167]: Revisión
              - generic [ref=e168]:
                - img [ref=e169]
                - text: Luis Vargas
            - generic [ref=e173] [cursor=pointer]:
              - generic [ref=e174]: Consulta Express
              - generic [ref=e175]:
                - img [ref=e176]
                - text: Isabel Reyes
          - generic [ref=e179]:
            - generic [ref=e180]: 10:00
            - generic [ref=e183] [cursor=pointer]:
              - generic [ref=e184]: Consulta General
              - generic [ref=e185]:
                - img [ref=e186]
                - text: Laura Díaz
            - generic [ref=e191] [cursor=pointer]:
              - generic [ref=e192]: Endodoncia
              - generic [ref=e193]:
                - img [ref=e194]
                - text: Diego Fernández
          - generic [ref=e199]:
            - generic [ref=e200]: 11:00
            - generic [ref=e202] [cursor=pointer]:
              - generic [ref=e203]: Consulta General
              - generic [ref=e204]:
                - img [ref=e205]
                - text: Carlos R.
            - generic [ref=e210] [cursor=pointer]:
              - generic [ref=e211]: Corona Dental
              - generic [ref=e212]:
                - img [ref=e213]
                - text: Francisco H.
            - generic [ref=e218] [cursor=pointer]:
              - generic [ref=e219]: Limpieza
              - generic [ref=e220]:
                - img [ref=e221]
                - text: Carmen Ruiz
          - generic [ref=e226]: 12:00
          - generic [ref=e234]: 13:00
          - generic [ref=e241]:
            - generic [ref=e242]: 14:00
            - generic [ref=e244] [cursor=pointer]:
              - generic [ref=e245]: Tratamiento Canal
              - generic [ref=e246]:
                - img [ref=e247]
                - text: Ana Martínez
            - generic [ref=e251] [cursor=pointer]:
              - generic [ref=e252]: Extracción
              - generic [ref=e253]:
                - img [ref=e254]
                - text: Roberto Gómez
            - generic [ref=e260] [cursor=pointer]:
              - generic [ref=e261]: Consulta
              - generic [ref=e262]:
                - img [ref=e263]
                - text: Alejandro M.
          - generic [ref=e267]:
            - generic [ref=e268]: 15:00
            - generic [ref=e273] [cursor=pointer]:
              - generic [ref=e274]: Blanqueamiento
              - generic [ref=e275]:
                - img [ref=e276]
                - text: Sofía Morales
          - generic [ref=e282]: 16:00
          - generic [ref=e290]: 17:00
          - generic [ref=e298]: 18:00
  - status [ref=e305]:
    - generic [ref=e306]:
      - img [ref=e308]
      - generic [ref=e310]:
        - text: Static route
        - button "Hide static indicator" [ref=e311] [cursor=pointer]:
          - img [ref=e312]
  - alert [ref=e315]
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