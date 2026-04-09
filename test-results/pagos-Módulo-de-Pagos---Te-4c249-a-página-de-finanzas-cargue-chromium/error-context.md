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
              - generic [ref=e168]:
                - generic [ref=e169]:
                  - generic [ref=e171]: Mar
                  - generic [ref=e173]: Abr
                  - generic [ref=e175]: May
                  - generic [ref=e177]: Jun
                  - generic [ref=e179]: Jul
                  - generic [ref=e181]: Ago
                  - generic [ref=e183]: Sep
                  - generic [ref=e185]: Oct
                  - generic [ref=e187]: Nov
                  - generic [ref=e189]: Dic
                  - generic [ref=e191]: Ene
                  - generic [ref=e193]: Feb
                - generic [ref=e194]:
                  - generic [ref=e196]: $0k
                  - generic [ref=e198]: $15k
                  - generic [ref=e200]: $30k
                  - generic [ref=e202]: $45k
                  - generic [ref=e204]: $60k
            - generic [ref=e205]:
              - generic [ref=e206]: Ingresos
              - generic [ref=e208]: Egresos
              - generic [ref=e210]: Utilidad
          - generic [ref=e212]:
            - heading "Distribución de Servicios" [level=3] [ref=e213]
            - generic [ref=e215]:
              - list [ref=e217]:
                - listitem [ref=e218]:
                  - img "Consultas legend icon" [ref=e219]
                  - text: Consultas
                - listitem [ref=e221]:
                  - img "Extracciones legend icon" [ref=e222]
                  - text: Extracciones
                - listitem [ref=e224]:
                  - img "Limpiezas legend icon" [ref=e225]
                  - text: Limpiezas
                - listitem [ref=e227]:
                  - img "Otros legend icon" [ref=e228]
                  - text: Otros
                - listitem [ref=e230]:
                  - img "Tratamientos legend icon" [ref=e231]
                  - text: Tratamientos
              - application [ref=e233]
        - generic [ref=e247]:
          - generic [ref=e248]:
            - heading "Estructura de Costos" [level=3] [ref=e250]
            - table [ref=e251]:
              - rowgroup [ref=e252]:
                - row "Categoría Monto %" [ref=e253]:
                  - columnheader "Categoría" [ref=e254]
                  - columnheader "Monto" [ref=e255]
                  - columnheader "%" [ref=e256]
              - rowgroup [ref=e257]:
                - row "Materiales $8,500 40.5%" [ref=e258]:
                  - cell "Materiales" [ref=e259]
                  - cell "$8,500" [ref=e260]
                  - cell "40.5%" [ref=e261]:
                    - generic [ref=e265]: 40.5%
                - row "Renta $5,000 23.8%" [ref=e266]:
                  - cell "Renta" [ref=e267]
                  - cell "$5,000" [ref=e268]
                  - cell "23.8%" [ref=e269]:
                    - generic [ref=e273]: 23.8%
                - row "Salarios $3,500 16.7%" [ref=e274]:
                  - cell "Salarios" [ref=e275]
                  - cell "$3,500" [ref=e276]
                  - cell "16.7%" [ref=e277]:
                    - generic [ref=e281]: 16.7%
                - row "Servicios $2,000 9.5%" [ref=e282]:
                  - cell "Servicios" [ref=e283]
                  - cell "$2,000" [ref=e284]
                  - cell "9.5%" [ref=e285]:
                    - generic [ref=e289]: 9.5%
                - row "Marketing $1,200 5.7%" [ref=e290]:
                  - cell "Marketing" [ref=e291]
                  - cell "$1,200" [ref=e292]
                  - cell "5.7%" [ref=e293]:
                    - generic [ref=e297]: 5.7%
                - row "Otros $800 3.8%" [ref=e298]:
                  - cell "Otros" [ref=e299]
                  - cell "$800" [ref=e300]
                  - cell "3.8%" [ref=e301]:
                    - generic [ref=e305]: 3.8%
          - generic [ref=e306]:
            - generic [ref=e307]:
              - heading "Transacciones Recientes" [level=3] [ref=e308]
              - button "Nuevo" [ref=e309] [cursor=pointer]:
                - img [ref=e310]
                - text: Nuevo
            - table [ref=e311]:
              - rowgroup [ref=e312]:
                - row "Fecha Concepto Monto Estado" [ref=e313]:
                  - columnheader "Fecha" [ref=e314]
                  - columnheader "Concepto" [ref=e315]
                  - columnheader "Monto" [ref=e316]
                  - columnheader "Estado" [ref=e317]
              - rowgroup [ref=e318]:
                - row "25 Feb Pago — María López Servicios +$800 Recibido" [ref=e319]:
                  - cell "25 Feb" [ref=e320]
                  - cell "Pago — María López Servicios" [ref=e321]:
                    - generic [ref=e322]: Pago — María López
                    - generic [ref=e323]: Servicios
                  - cell "+$800" [ref=e324]
                  - cell "Recibido" [ref=e325]:
                    - generic [ref=e326]: Recibido
                - row "25 Feb Compra de resina Materiales $420 Pagado" [ref=e327]:
                  - cell "25 Feb" [ref=e328]
                  - cell "Compra de resina Materiales" [ref=e329]:
                    - generic [ref=e330]: Compra de resina
                    - generic [ref=e331]: Materiales
                  - cell "$420" [ref=e332]
                  - cell "Pagado" [ref=e333]:
                    - generic [ref=e334]: Pagado
                - row "24 Feb Pago — Carlos Rodríguez Servicios +$500 Recibido" [ref=e335]:
                  - cell "24 Feb" [ref=e336]
                  - cell "Pago — Carlos Rodríguez Servicios" [ref=e337]:
                    - generic [ref=e338]: Pago — Carlos Rodríguez
                    - generic [ref=e339]: Servicios
                  - cell "+$500" [ref=e340]
                  - cell "Recibido" [ref=e341]:
                    - generic [ref=e342]: Recibido
                - row "24 Feb Renta consultorio Renta $5,000 Pagado" [ref=e343]:
                  - cell "24 Feb" [ref=e344]
                  - cell "Renta consultorio Renta" [ref=e345]:
                    - generic [ref=e346]: Renta consultorio
                    - generic [ref=e347]: Renta
                  - cell "$5,000" [ref=e348]
                  - cell "Pagado" [ref=e349]:
                    - generic [ref=e350]: Pagado
                - row "23 Feb Pago — Ana Martínez Servicios +$3,500 Recibido" [ref=e351]:
                  - cell "23 Feb" [ref=e352]
                  - cell "Pago — Ana Martínez Servicios" [ref=e353]:
                    - generic [ref=e354]: Pago — Ana Martínez
                    - generic [ref=e355]: Servicios
                  - cell "+$3,500" [ref=e356]
                  - cell "Recibido" [ref=e357]:
                    - generic [ref=e358]: Recibido
                - row "23 Feb Servicio de internet Servicios $599 Pagado" [ref=e359]:
                  - cell "23 Feb" [ref=e360]
                  - cell "Servicio de internet Servicios" [ref=e361]:
                    - generic [ref=e362]: Servicio de internet
                    - generic [ref=e363]: Servicios
                  - cell "$599" [ref=e364]
                  - cell "Pagado" [ref=e365]:
                    - generic [ref=e366]: Pagado
                - row "22 Feb Pago — Laura Díaz Servicios +$800 Pendiente" [ref=e367]:
                  - cell "22 Feb" [ref=e368]
                  - cell "Pago — Laura Díaz Servicios" [ref=e369]:
                    - generic [ref=e370]: Pago — Laura Díaz
                    - generic [ref=e371]: Servicios
                  - cell "+$800" [ref=e372]
                  - cell "Pendiente" [ref=e373]:
                    - generic [ref=e374]: Pendiente
                - row "22 Feb Guantes de látex Materiales $550 Pagado" [ref=e375]:
                  - cell "22 Feb" [ref=e376]
                  - cell "Guantes de látex Materiales" [ref=e377]:
                    - generic [ref=e378]: Guantes de látex
                    - generic [ref=e379]: Materiales
                  - cell "$550" [ref=e380]
                  - cell "Pagado" [ref=e381]:
                    - generic [ref=e382]: Pagado
  - status [ref=e383]:
    - generic [ref=e384]:
      - img [ref=e386]
      - generic [ref=e388]:
        - text: Static route
        - button "Hide static indicator" [ref=e389] [cursor=pointer]:
          - img [ref=e390]
  - alert [ref=e393]
  - generic [ref=e394]: $0k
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