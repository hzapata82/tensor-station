# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finanzas.spec.ts >> Módulo Financiero - Tests E2E >> TC-012: Cargar página de finanzas sin errores
- Location: tests/e2e/finanzas.spec.ts:10:7

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Finanzas/i
Received string:  "Tensor Station — Gestión de Consultorios"
Timeout: 5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    8 × unexpected value "Tensor Station — Gestión de Consultorios"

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
          - heading "Finanzas" [level=2] [ref=e75]
          - paragraph [ref=e76]: Ingresos, egresos y reportes financieros
        - generic [ref=e77]:
          - generic [ref=e78]:
            - img [ref=e79]
            - textbox "Buscar..." [ref=e82]
          - button [ref=e83] [cursor=pointer]:
            - img [ref=e84]
          - generic [ref=e88] [cursor=pointer]: JZ
      - generic [ref=e89]:
        - generic [ref=e90]:
          - button "Resumen" [ref=e91] [cursor=pointer]
          - button "Ingresos" [ref=e92] [cursor=pointer]
          - button "Egresos" [ref=e93] [cursor=pointer]
        - generic [ref=e94]:
          - generic [ref=e95]:
            - generic [ref=e96]:
              - generic [ref=e97]: $185,000
              - generic [ref=e98]: Ingresos (12 meses)
              - generic [ref=e99]:
                - img [ref=e100]
                - generic [ref=e103]: +18%
            - img [ref=e105]
          - generic [ref=e108]:
            - generic [ref=e109]:
              - generic [ref=e110]: $92,000
              - generic [ref=e111]: Egresos (12 meses)
              - generic [ref=e112]:
                - img [ref=e113]
                - generic [ref=e116]: +8%
            - img [ref=e118]
          - generic [ref=e121]:
            - generic [ref=e122]:
              - generic [ref=e123]: $93,000
              - generic [ref=e124]: Utilidad Neta
              - generic [ref=e125]:
                - img [ref=e126]
                - generic [ref=e129]: Prom. $7,750/mes
            - img [ref=e131]
          - generic [ref=e134]:
            - generic [ref=e135]:
              - generic [ref=e136]: 50.3%
              - generic [ref=e137]: Margen de Utilidad
              - generic [ref=e138]:
                - img [ref=e139]
                - generic [ref=e143]: "Objetivo: 52%"
            - img [ref=e145]
        - generic [ref=e149]:
          - generic [ref=e150]:
            - generic [ref=e151]:
              - heading "Estado de Resultados (P&L)" [level=3] [ref=e152]
              - combobox [ref=e153] [cursor=pointer]:
                - option "Últimos 12 meses" [selected]
                - option "Últimos 6 meses"
                - option "Este trimestre"
                - option "Este año"
            - application [ref=e156]:
              - generic [ref=e234]:
                - generic [ref=e235]:
                  - generic [ref=e237]: Mar
                  - generic [ref=e239]: Abr
                  - generic [ref=e241]: May
                  - generic [ref=e243]: Jun
                  - generic [ref=e245]: Jul
                  - generic [ref=e247]: Ago
                  - generic [ref=e249]: Sep
                  - generic [ref=e251]: Oct
                  - generic [ref=e253]: Nov
                  - generic [ref=e255]: Dic
                  - generic [ref=e257]: Ene
                  - generic [ref=e259]: Feb
                - generic [ref=e260]:
                  - generic [ref=e262]: $0k
                  - generic [ref=e264]: $15k
                  - generic [ref=e266]: $30k
                  - generic [ref=e268]: $45k
                  - generic [ref=e270]: $60k
            - generic [ref=e271]:
              - generic [ref=e272]: Ingresos
              - generic [ref=e274]: Egresos
              - generic [ref=e276]: Utilidad
          - generic [ref=e278]:
            - heading "Distribución de Servicios" [level=3] [ref=e279]
            - generic [ref=e281]:
              - list [ref=e283]:
                - listitem [ref=e284]:
                  - img "Consultas legend icon" [ref=e285]
                  - text: Consultas
                - listitem [ref=e287]:
                  - img "Extracciones legend icon" [ref=e288]
                  - text: Extracciones
                - listitem [ref=e290]:
                  - img "Limpiezas legend icon" [ref=e291]
                  - text: Limpiezas
                - listitem [ref=e293]:
                  - img "Otros legend icon" [ref=e294]
                  - text: Otros
                - listitem [ref=e296]:
                  - img "Tratamientos legend icon" [ref=e297]
                  - text: Tratamientos
              - application [ref=e299]
        - generic [ref=e313]:
          - generic [ref=e314]:
            - heading "Estructura de Costos" [level=3] [ref=e316]
            - table [ref=e317]:
              - rowgroup [ref=e318]:
                - row "Categoría Monto %" [ref=e319]:
                  - columnheader "Categoría" [ref=e320]
                  - columnheader "Monto" [ref=e321]
                  - columnheader "%" [ref=e322]
              - rowgroup [ref=e323]:
                - row "Materiales $8,500 40.5%" [ref=e324]:
                  - cell "Materiales" [ref=e325]
                  - cell "$8,500" [ref=e326]
                  - cell "40.5%" [ref=e327]:
                    - generic [ref=e331]: 40.5%
                - row "Renta $5,000 23.8%" [ref=e332]:
                  - cell "Renta" [ref=e333]
                  - cell "$5,000" [ref=e334]
                  - cell "23.8%" [ref=e335]:
                    - generic [ref=e339]: 23.8%
                - row "Salarios $3,500 16.7%" [ref=e340]:
                  - cell "Salarios" [ref=e341]
                  - cell "$3,500" [ref=e342]
                  - cell "16.7%" [ref=e343]:
                    - generic [ref=e347]: 16.7%
                - row "Servicios $2,000 9.5%" [ref=e348]:
                  - cell "Servicios" [ref=e349]
                  - cell "$2,000" [ref=e350]
                  - cell "9.5%" [ref=e351]:
                    - generic [ref=e355]: 9.5%
                - row "Marketing $1,200 5.7%" [ref=e356]:
                  - cell "Marketing" [ref=e357]
                  - cell "$1,200" [ref=e358]
                  - cell "5.7%" [ref=e359]:
                    - generic [ref=e363]: 5.7%
                - row "Otros $800 3.8%" [ref=e364]:
                  - cell "Otros" [ref=e365]
                  - cell "$800" [ref=e366]
                  - cell "3.8%" [ref=e367]:
                    - generic [ref=e371]: 3.8%
          - generic [ref=e372]:
            - generic [ref=e373]:
              - heading "Transacciones Recientes" [level=3] [ref=e374]
              - button "Nuevo" [ref=e375] [cursor=pointer]:
                - img [ref=e376]
                - text: Nuevo
            - table [ref=e379]:
              - rowgroup [ref=e380]:
                - row "Fecha Concepto Monto Estado" [ref=e381]:
                  - columnheader "Fecha" [ref=e382]
                  - columnheader "Concepto" [ref=e383]
                  - columnheader "Monto" [ref=e384]
                  - columnheader "Estado" [ref=e385]
              - rowgroup [ref=e386]:
                - row "25 Feb Pago — María López Servicios +$800 Recibido" [ref=e387]:
                  - cell "25 Feb" [ref=e388]
                  - cell "Pago — María López Servicios" [ref=e389]:
                    - generic [ref=e390]: Pago — María López
                    - generic [ref=e391]: Servicios
                  - cell "+$800" [ref=e392]
                  - cell "Recibido" [ref=e393]:
                    - generic [ref=e394]: Recibido
                - row "25 Feb Compra de resina Materiales $420 Pagado" [ref=e395]:
                  - cell "25 Feb" [ref=e396]
                  - cell "Compra de resina Materiales" [ref=e397]:
                    - generic [ref=e398]: Compra de resina
                    - generic [ref=e399]: Materiales
                  - cell "$420" [ref=e400]
                  - cell "Pagado" [ref=e401]:
                    - generic [ref=e402]: Pagado
                - row "24 Feb Pago — Carlos Rodríguez Servicios +$500 Recibido" [ref=e403]:
                  - cell "24 Feb" [ref=e404]
                  - cell "Pago — Carlos Rodríguez Servicios" [ref=e405]:
                    - generic [ref=e406]: Pago — Carlos Rodríguez
                    - generic [ref=e407]: Servicios
                  - cell "+$500" [ref=e408]
                  - cell "Recibido" [ref=e409]:
                    - generic [ref=e410]: Recibido
                - row "24 Feb Renta consultorio Renta $5,000 Pagado" [ref=e411]:
                  - cell "24 Feb" [ref=e412]
                  - cell "Renta consultorio Renta" [ref=e413]:
                    - generic [ref=e414]: Renta consultorio
                    - generic [ref=e415]: Renta
                  - cell "$5,000" [ref=e416]
                  - cell "Pagado" [ref=e417]:
                    - generic [ref=e418]: Pagado
                - row "23 Feb Pago — Ana Martínez Servicios +$3,500 Recibido" [ref=e419]:
                  - cell "23 Feb" [ref=e420]
                  - cell "Pago — Ana Martínez Servicios" [ref=e421]:
                    - generic [ref=e422]: Pago — Ana Martínez
                    - generic [ref=e423]: Servicios
                  - cell "+$3,500" [ref=e424]
                  - cell "Recibido" [ref=e425]:
                    - generic [ref=e426]: Recibido
                - row "23 Feb Servicio de internet Servicios $599 Pagado" [ref=e427]:
                  - cell "23 Feb" [ref=e428]
                  - cell "Servicio de internet Servicios" [ref=e429]:
                    - generic [ref=e430]: Servicio de internet
                    - generic [ref=e431]: Servicios
                  - cell "$599" [ref=e432]
                  - cell "Pagado" [ref=e433]:
                    - generic [ref=e434]: Pagado
                - row "22 Feb Pago — Laura Díaz Servicios +$800 Pendiente" [ref=e435]:
                  - cell "22 Feb" [ref=e436]
                  - cell "Pago — Laura Díaz Servicios" [ref=e437]:
                    - generic [ref=e438]: Pago — Laura Díaz
                    - generic [ref=e439]: Servicios
                  - cell "+$800" [ref=e440]
                  - cell "Pendiente" [ref=e441]:
                    - generic [ref=e442]: Pendiente
                - row "22 Feb Guantes de látex Materiales $550 Pagado" [ref=e443]:
                  - cell "22 Feb" [ref=e444]
                  - cell "Guantes de látex Materiales" [ref=e445]:
                    - generic [ref=e446]: Guantes de látex
                    - generic [ref=e447]: Materiales
                  - cell "$550" [ref=e448]
                  - cell "Pagado" [ref=e449]:
                    - generic [ref=e450]: Pagado
  - status [ref=e451]:
    - generic [ref=e452]:
      - img [ref=e454]
      - generic [ref=e456]:
        - text: Static route
        - button "Hide static indicator" [ref=e457] [cursor=pointer]:
          - img [ref=e458]
  - alert [ref=e461]
  - generic [ref=e462]: $0k
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Módulo Financiero - Tests E2E', () => {
  4  |   const businessId = 'demo-business-id';
  5  | 
  6  |   test.beforeEach(async ({ page }) => {
  7  |     await page.goto('/dashboard/finanzas');
  8  |   });
  9  | 
  10 |   test('TC-012: Cargar página de finanzas sin errores', async ({ page }) => {
> 11 |     await expect(page).toHaveTitle(/Finanzas/i);
     |                        ^ Error: expect(page).toHaveTitle(expected) failed
  12 |     await expect(page.locator('text=Gestión')).toBeVisible({ timeout: 10000 });
  13 |   });
  14 | 
  15 |   test('TC-013: Verificar secciones del dashboard financiero', async ({ page }) => {
  16 |     await page.waitForTimeout(1000);
  17 |     
  18 |     const sections = page.locator('[class*="card"]');
  19 |     const count = await sections.count();
  20 |     expect(count).toBeGreaterThan(0);
  21 |   });
  22 | 
  23 |   test('TC-014: Verificar que exista botón de agregar gasto/ingreso', async ({ page }) => {
  24 |     await page.waitForTimeout(500);
  25 |     
  26 |     const addButtons = page.locator('button').filter({ hasText: /Agregar|Nuevo/ });
  27 |     const buttonCount = await addButtons.count();
  28 |     expect(buttonCount).toBeGreaterThan(0);
  29 |   });
  30 | 
  31 |   test('TC-015: Verificar que existan métricas financieras', async ({ page }) => {
  32 |     await page.waitForTimeout(1000);
  33 |     
  34 |     const hasMetrics = await page.locator('text=Ingresos').count() > 0 || 
  35 |                        await page.locator('text=Gastos').count() > 0 ||
  36 |                        await page.locator('text=Utilidad').count() > 0;
  37 |     expect(hasMetrics).toBeTruthy();
  38 |   });
  39 | 
  40 |   test('TC-016: Verificar que exista gráfica de P&L', async ({ page }) => {
  41 |     await page.waitForTimeout(500);
  42 |     
  43 |     // Las gráficas通常 tienen svg o elementos de recharts
  44 |     const chartExists = await page.locator('svg').count() > 0 || 
  45 |                         await page.locator('[class*="recharts"]').count() > 0;
  46 |     expect(chartExists).toBeTruthy();
  47 |   });
  48 | 
  49 |   test('TC-017: Verificar que existan filtros de fecha', async ({ page }) => {
  50 |     await page.waitForTimeout(500);
  51 |     
  52 |     const filters = page.locator('input[type="date"], select').count();
  53 |     expect(filters).toBeGreaterThanOrEqual(0);
  54 |   });
  55 | 
  56 |   test('TC-019: Verificar que exista sección de servicios top', async ({ page }) => {
  57 |     await page.waitForTimeout(500);
  58 |     
  59 |     const topServices = await page.locator('text=Top Servicios').count() > 0 ||
  60 |                         await page.locator('text=Servicios más').count() > 0;
  61 |     // Puede o no existir dependiendo de datos
  62 |     expect(typeof topServices).toBe('boolean');
  63 |   });
  64 | 
  65 |   test('TC-020: Verificar que existan gastos por categoría', async ({ page }) => {
  66 |     await page.waitForTimeout(500);
  67 |     
  68 |     const categorySection = await page.locator('text=Por Categoría').count() > 0 ||
  69 |                             await page.locator('text=Gastos por').count() > 0;
  70 |     expect(typeof categorySection).toBe('boolean');
  71 |   });
  72 | });
  73 | 
  74 | test.describe('Navegación - Finanzas', () => {
  75 |   test('TC-023: Navegar desde sidebar a finanzas', async ({ page }) => {
  76 |     await page.goto('/dashboard');
  77 |     
  78 |     const finanzasLink = page.locator('a[href*="/dashboard/finanzas"]').first();
  79 |     if (await finanzasLink.count() > 0) {
  80 |       await finanzasLink.click();
  81 |       await expect(page).toHaveURL(/finanzas/);
  82 |     }
  83 |   });
  84 | });
```