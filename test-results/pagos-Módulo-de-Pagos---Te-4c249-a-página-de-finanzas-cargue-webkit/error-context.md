# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pagos.spec.ts >> Módulo de Pagos - Tests E2E >> TC-045: Verificar que la página de finanzas cargue
- Location: tests/e2e/pagos.spec.ts:9:7

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Finanzas/i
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
          - heading "Finanzas" [level=2] [ref=e64]
          - paragraph [ref=e65]: Ingresos, egresos y reportes financieros
        - generic [ref=e66]:
          - generic [ref=e67]:
            - img [ref=e68]
            - textbox "Buscar..." [ref=e71]
          - button [ref=e72] [cursor=pointer]:
            - img [ref=e73]
          - generic [ref=e77] [cursor=pointer]: JZ
      - generic [ref=e78]:
        - generic [ref=e79]:
          - button "Resumen" [ref=e80] [cursor=pointer]
          - button "Ingresos" [ref=e81] [cursor=pointer]
          - button "Egresos" [ref=e82] [cursor=pointer]
        - generic [ref=e83]:
          - generic [ref=e84]:
            - generic [ref=e85]:
              - generic [ref=e86]: $185,000
              - generic [ref=e87]: Ingresos (12 meses)
              - generic [ref=e88]:
                - img [ref=e89]
                - generic [ref=e92]: +18%
            - img [ref=e94]
          - generic [ref=e97]:
            - generic [ref=e98]:
              - generic [ref=e99]: $92,000
              - generic [ref=e100]: Egresos (12 meses)
              - generic [ref=e101]:
                - img [ref=e102]
                - generic [ref=e105]: +8%
            - img [ref=e107]
          - generic [ref=e110]:
            - generic [ref=e111]:
              - generic [ref=e112]: $93,000
              - generic [ref=e113]: Utilidad Neta
              - generic [ref=e114]:
                - img [ref=e115]
                - generic [ref=e117]: Prom. $7,750/mes
            - img [ref=e119]
          - generic [ref=e121]:
            - generic [ref=e122]:
              - generic [ref=e123]: 50.3%
              - generic [ref=e124]: Margen de Utilidad
              - generic [ref=e125]:
                - img [ref=e126]
                - generic [ref=e130]: "Objetivo: 52%"
            - img [ref=e132]
        - generic [ref=e136]:
          - generic [ref=e137]:
            - generic [ref=e138]:
              - heading "Estado de Resultados (P&L)" [level=3] [ref=e139]
              - combobox [ref=e140] [cursor=pointer]:
                - option "Últimos 12 meses" [selected]
                - option "Últimos 6 meses"
                - option "Este trimestre"
                - option "Este año"
            - application [ref=e143]:
              - generic [ref=e169]:
                - generic [ref=e170]:
                  - generic [ref=e172]: Mar
                  - generic [ref=e174]: Abr
                  - generic [ref=e176]: May
                  - generic [ref=e178]: Jun
                  - generic [ref=e180]: Jul
                  - generic [ref=e182]: Ago
                  - generic [ref=e184]: Sep
                  - generic [ref=e186]: Oct
                  - generic [ref=e188]: Nov
                  - generic [ref=e190]: Dic
                  - generic [ref=e192]: Ene
                  - generic [ref=e194]: Feb
                - generic [ref=e195]:
                  - generic [ref=e197]: $0k
                  - generic [ref=e199]: $15k
                  - generic [ref=e201]: $30k
                  - generic [ref=e203]: $45k
                  - generic [ref=e205]: $60k
            - generic [ref=e206]:
              - generic [ref=e207]: Ingresos
              - generic [ref=e209]: Egresos
              - generic [ref=e211]: Utilidad
          - generic [ref=e213]:
            - heading "Distribución de Servicios" [level=3] [ref=e214]
            - generic [ref=e216]:
              - list [ref=e218]:
                - listitem [ref=e219]:
                  - img "Consultas legend icon" [ref=e220]
                  - text: Consultas
                - listitem [ref=e222]:
                  - img "Extracciones legend icon" [ref=e223]
                  - text: Extracciones
                - listitem [ref=e225]:
                  - img "Limpiezas legend icon" [ref=e226]
                  - text: Limpiezas
                - listitem [ref=e228]:
                  - img "Otros legend icon" [ref=e229]
                  - text: Otros
                - listitem [ref=e231]:
                  - img "Tratamientos legend icon" [ref=e232]
                  - text: Tratamientos
              - application [ref=e234]:
                - generic [ref=e249]:
                  - generic [ref=e252]: 40%
                  - generic [ref=e255]: 25%
                  - generic [ref=e258]: 20%
                  - generic [ref=e261]: 10%
                  - generic [ref=e264]: 5%
        - generic [ref=e265]:
          - generic [ref=e266]:
            - heading "Estructura de Costos" [level=3] [ref=e268]
            - table [ref=e269]:
              - rowgroup [ref=e270]:
                - row "Categoría Monto %" [ref=e271]:
                  - columnheader "Categoría" [ref=e272]
                  - columnheader "Monto" [ref=e273]
                  - columnheader "%" [ref=e274]
              - rowgroup [ref=e275]:
                - row "Materiales $8,500 40.5%" [ref=e276]:
                  - cell "Materiales" [ref=e277]
                  - cell "$8,500" [ref=e278]
                  - cell "40.5%" [ref=e279]:
                    - generic [ref=e283]: 40.5%
                - row "Renta $5,000 23.8%" [ref=e284]:
                  - cell "Renta" [ref=e285]
                  - cell "$5,000" [ref=e286]
                  - cell "23.8%" [ref=e287]:
                    - generic [ref=e291]: 23.8%
                - row "Salarios $3,500 16.7%" [ref=e292]:
                  - cell "Salarios" [ref=e293]
                  - cell "$3,500" [ref=e294]
                  - cell "16.7%" [ref=e295]:
                    - generic [ref=e299]: 16.7%
                - row "Servicios $2,000 9.5%" [ref=e300]:
                  - cell "Servicios" [ref=e301]
                  - cell "$2,000" [ref=e302]
                  - cell "9.5%" [ref=e303]:
                    - generic [ref=e307]: 9.5%
                - row "Marketing $1,200 5.7%" [ref=e308]:
                  - cell "Marketing" [ref=e309]
                  - cell "$1,200" [ref=e310]
                  - cell "5.7%" [ref=e311]:
                    - generic [ref=e315]: 5.7%
                - row "Otros $800 3.8%" [ref=e316]:
                  - cell "Otros" [ref=e317]
                  - cell "$800" [ref=e318]
                  - cell "3.8%" [ref=e319]:
                    - generic [ref=e323]: 3.8%
          - generic [ref=e324]:
            - generic [ref=e325]:
              - heading "Transacciones Recientes" [level=3] [ref=e326]
              - button "Nuevo" [ref=e327] [cursor=pointer]:
                - img [ref=e328]
                - text: Nuevo
            - table [ref=e329]:
              - rowgroup [ref=e330]:
                - row "Fecha Concepto Monto Estado" [ref=e331]:
                  - columnheader "Fecha" [ref=e332]
                  - columnheader "Concepto" [ref=e333]
                  - columnheader "Monto" [ref=e334]
                  - columnheader "Estado" [ref=e335]
              - rowgroup [ref=e336]:
                - row "25 Feb Pago — María López Servicios +$800 Recibido" [ref=e337]:
                  - cell "25 Feb" [ref=e338]
                  - cell "Pago — María López Servicios" [ref=e339]:
                    - generic [ref=e340]: Pago — María López
                    - generic [ref=e341]: Servicios
                  - cell "+$800" [ref=e342]
                  - cell "Recibido" [ref=e343]:
                    - generic [ref=e344]: Recibido
                - row "25 Feb Compra de resina Materiales $420 Pagado" [ref=e345]:
                  - cell "25 Feb" [ref=e346]
                  - cell "Compra de resina Materiales" [ref=e347]:
                    - generic [ref=e348]: Compra de resina
                    - generic [ref=e349]: Materiales
                  - cell "$420" [ref=e350]
                  - cell "Pagado" [ref=e351]:
                    - generic [ref=e352]: Pagado
                - row "24 Feb Pago — Carlos Rodríguez Servicios +$500 Recibido" [ref=e353]:
                  - cell "24 Feb" [ref=e354]
                  - cell "Pago — Carlos Rodríguez Servicios" [ref=e355]:
                    - generic [ref=e356]: Pago — Carlos Rodríguez
                    - generic [ref=e357]: Servicios
                  - cell "+$500" [ref=e358]
                  - cell "Recibido" [ref=e359]:
                    - generic [ref=e360]: Recibido
                - row "24 Feb Renta consultorio Renta $5,000 Pagado" [ref=e361]:
                  - cell "24 Feb" [ref=e362]
                  - cell "Renta consultorio Renta" [ref=e363]:
                    - generic [ref=e364]: Renta consultorio
                    - generic [ref=e365]: Renta
                  - cell "$5,000" [ref=e366]
                  - cell "Pagado" [ref=e367]:
                    - generic [ref=e368]: Pagado
                - row "23 Feb Pago — Ana Martínez Servicios +$3,500 Recibido" [ref=e369]:
                  - cell "23 Feb" [ref=e370]
                  - cell "Pago — Ana Martínez Servicios" [ref=e371]:
                    - generic [ref=e372]: Pago — Ana Martínez
                    - generic [ref=e373]: Servicios
                  - cell "+$3,500" [ref=e374]
                  - cell "Recibido" [ref=e375]:
                    - generic [ref=e376]: Recibido
                - row "23 Feb Servicio de internet Servicios $599 Pagado" [ref=e377]:
                  - cell "23 Feb" [ref=e378]
                  - cell "Servicio de internet Servicios" [ref=e379]:
                    - generic [ref=e380]: Servicio de internet
                    - generic [ref=e381]: Servicios
                  - cell "$599" [ref=e382]
                  - cell "Pagado" [ref=e383]:
                    - generic [ref=e384]: Pagado
                - row "22 Feb Pago — Laura Díaz Servicios +$800 Pendiente" [ref=e385]:
                  - cell "22 Feb" [ref=e386]
                  - cell "Pago — Laura Díaz Servicios" [ref=e387]:
                    - generic [ref=e388]: Pago — Laura Díaz
                    - generic [ref=e389]: Servicios
                  - cell "+$800" [ref=e390]
                  - cell "Pendiente" [ref=e391]:
                    - generic [ref=e392]: Pendiente
                - row "22 Feb Guantes de látex Materiales $550 Pagado" [ref=e393]:
                  - cell "22 Feb" [ref=e394]
                  - cell "Guantes de látex Materiales" [ref=e395]:
                    - generic [ref=e396]: Guantes de látex
                    - generic [ref=e397]: Materiales
                  - cell "$550" [ref=e398]
                  - cell "Pagado" [ref=e399]:
                    - generic [ref=e400]: Pagado
  - status [ref=e401]:
    - generic [ref=e402]:
      - img [ref=e404]
      - generic [ref=e406]:
        - text: Static route
        - button "Hide static indicator" [ref=e407] [cursor=pointer]:
          - img [ref=e408]
  - alert [ref=e411]
  - generic [ref=e412]: $0k
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Módulo de Pagos - Tests E2E', () => {
  4  |   test.beforeEach(async ({ page }) => {
  5  |     // Ir a la página de finanzas donde se gestionan los pagos
  6  |     await page.goto('/dashboard/finanzas');
  7  |   });
  8  | 
  9  |   test('TC-045: Verificar que la página de finanzas cargue', async ({ page }) => {
> 10 |     await expect(page).toHaveTitle(/Finanzas/i);
     |                        ^ Error: expect(page).toHaveTitle(expected) failed
  11 |     await expect(page.locator('text=Gestión')).toBeVisible({ timeout: 10000 });
  12 |   });
  13 | 
  14 |   test('TC-046: Verificar controles de registro de ingresos', async ({ page }) => {
  15 |     await page.waitForTimeout(500);
  16 |     
  17 |     // La página de finanzas debe tener controles para registrar ingresos
  18 |     const hasControls = await page.locator('button:has-text("Agregar"), button:has-text("Nuevo")').count() >= 0;
  19 |     expect(typeof hasControls).toBe('boolean');
  20 |   });
  21 | 
  22 |   test('TC-047: Verificar indicadores de estado de transacciones', async ({ page }) => {
  23 |     await page.waitForTimeout(500);
  24 |     
  25 |     // La página puede tener badges o indicadores de estado
  26 |     const hasStatusIndicators = await page.locator('[class*="badge"], [class*="status"]').count() >= 0;
  27 |     expect(typeof hasStatusIndicators).toBe('boolean');
  28 |   });
  29 | 
  30 |   test('TC-048: Verificar que existan transacciones/movimientos', async ({ page }) => {
  31 |     await page.waitForTimeout(500);
  32 |     
  33 |     // Verificar que existe alguna sección de transacciones o lista
  34 |     const hasTransactions = await page.locator('table, [class*="list"], [class*="card"]').count() >= 0;
  35 |     expect(typeof hasTransactions).toBe('boolean');
  36 |   });
  37 | 
  38 |   test('Verificar integración con gráficas de ingresos', async ({ page }) => {
  39 |     await page.waitForTimeout(500);
  40 |     
  41 |     // Las finanzas tienen gráficas de Recharts
  42 |     const hasCharts = await page.locator('svg, [class*="recharts"]').count() >= 0;
  43 |     expect(typeof hasCharts).toBe('boolean');
  44 |   });
  45 | 
  46 |   test('Verificar métricas de P&L', async ({ page }) => {
  47 |     await page.waitForTimeout(500);
  48 |     
  49 |     // La página debe mostrar métricas de ingresos/gastos
  50 |     const hasMetrics = await page.locator('text=Ingresos, text=Gastos, text=Utilidad').count() >= 0;
  51 |     expect(typeof hasMetrics).toBe('boolean');
  52 |   });
  53 | });
  54 | 
  55 | test.describe('Navegación - Pagos', () => {
  56 |   test('Navegar a finanzas desde sidebar', async ({ page }) => {
  57 |     await page.goto('/dashboard');
  58 |     
  59 |     const finanzasLink = page.locator('a[href*="/dashboard/finanzas"]').first();
  60 |     if (await finanzasLink.count() > 0) {
  61 |       await finanzasLink.click();
  62 |       await expect(page).toHaveURL(/finanzas/);
  63 |     }
  64 |   });
  65 | });
```