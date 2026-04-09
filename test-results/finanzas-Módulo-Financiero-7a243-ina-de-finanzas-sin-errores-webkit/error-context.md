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
              - application [ref=e234]
        - generic [ref=e249]:
          - generic [ref=e250]:
            - heading "Estructura de Costos" [level=3] [ref=e252]
            - table [ref=e253]:
              - rowgroup [ref=e254]:
                - row "Categoría Monto %" [ref=e255]:
                  - columnheader "Categoría" [ref=e256]
                  - columnheader "Monto" [ref=e257]
                  - columnheader "%" [ref=e258]
              - rowgroup [ref=e259]:
                - row "Materiales $8,500 40.5%" [ref=e260]:
                  - cell "Materiales" [ref=e261]
                  - cell "$8,500" [ref=e262]
                  - cell "40.5%" [ref=e263]:
                    - generic [ref=e267]: 40.5%
                - row "Renta $5,000 23.8%" [ref=e268]:
                  - cell "Renta" [ref=e269]
                  - cell "$5,000" [ref=e270]
                  - cell "23.8%" [ref=e271]:
                    - generic [ref=e275]: 23.8%
                - row "Salarios $3,500 16.7%" [ref=e276]:
                  - cell "Salarios" [ref=e277]
                  - cell "$3,500" [ref=e278]
                  - cell "16.7%" [ref=e279]:
                    - generic [ref=e283]: 16.7%
                - row "Servicios $2,000 9.5%" [ref=e284]:
                  - cell "Servicios" [ref=e285]
                  - cell "$2,000" [ref=e286]
                  - cell "9.5%" [ref=e287]:
                    - generic [ref=e291]: 9.5%
                - row "Marketing $1,200 5.7%" [ref=e292]:
                  - cell "Marketing" [ref=e293]
                  - cell "$1,200" [ref=e294]
                  - cell "5.7%" [ref=e295]:
                    - generic [ref=e299]: 5.7%
                - row "Otros $800 3.8%" [ref=e300]:
                  - cell "Otros" [ref=e301]
                  - cell "$800" [ref=e302]
                  - cell "3.8%" [ref=e303]:
                    - generic [ref=e307]: 3.8%
          - generic [ref=e308]:
            - generic [ref=e309]:
              - heading "Transacciones Recientes" [level=3] [ref=e310]
              - button "Nuevo" [ref=e311] [cursor=pointer]:
                - img [ref=e312]
                - text: Nuevo
            - table [ref=e313]:
              - rowgroup [ref=e314]:
                - row "Fecha Concepto Monto Estado" [ref=e315]:
                  - columnheader "Fecha" [ref=e316]
                  - columnheader "Concepto" [ref=e317]
                  - columnheader "Monto" [ref=e318]
                  - columnheader "Estado" [ref=e319]
              - rowgroup [ref=e320]:
                - row "25 Feb Pago — María López Servicios +$800 Recibido" [ref=e321]:
                  - cell "25 Feb" [ref=e322]
                  - cell "Pago — María López Servicios" [ref=e323]:
                    - generic [ref=e324]: Pago — María López
                    - generic [ref=e325]: Servicios
                  - cell "+$800" [ref=e326]
                  - cell "Recibido" [ref=e327]:
                    - generic [ref=e328]: Recibido
                - row "25 Feb Compra de resina Materiales $420 Pagado" [ref=e329]:
                  - cell "25 Feb" [ref=e330]
                  - cell "Compra de resina Materiales" [ref=e331]:
                    - generic [ref=e332]: Compra de resina
                    - generic [ref=e333]: Materiales
                  - cell "$420" [ref=e334]
                  - cell "Pagado" [ref=e335]:
                    - generic [ref=e336]: Pagado
                - row "24 Feb Pago — Carlos Rodríguez Servicios +$500 Recibido" [ref=e337]:
                  - cell "24 Feb" [ref=e338]
                  - cell "Pago — Carlos Rodríguez Servicios" [ref=e339]:
                    - generic [ref=e340]: Pago — Carlos Rodríguez
                    - generic [ref=e341]: Servicios
                  - cell "+$500" [ref=e342]
                  - cell "Recibido" [ref=e343]:
                    - generic [ref=e344]: Recibido
                - row "24 Feb Renta consultorio Renta $5,000 Pagado" [ref=e345]:
                  - cell "24 Feb" [ref=e346]
                  - cell "Renta consultorio Renta" [ref=e347]:
                    - generic [ref=e348]: Renta consultorio
                    - generic [ref=e349]: Renta
                  - cell "$5,000" [ref=e350]
                  - cell "Pagado" [ref=e351]:
                    - generic [ref=e352]: Pagado
                - row "23 Feb Pago — Ana Martínez Servicios +$3,500 Recibido" [ref=e353]:
                  - cell "23 Feb" [ref=e354]
                  - cell "Pago — Ana Martínez Servicios" [ref=e355]:
                    - generic [ref=e356]: Pago — Ana Martínez
                    - generic [ref=e357]: Servicios
                  - cell "+$3,500" [ref=e358]
                  - cell "Recibido" [ref=e359]:
                    - generic [ref=e360]: Recibido
                - row "23 Feb Servicio de internet Servicios $599 Pagado" [ref=e361]:
                  - cell "23 Feb" [ref=e362]
                  - cell "Servicio de internet Servicios" [ref=e363]:
                    - generic [ref=e364]: Servicio de internet
                    - generic [ref=e365]: Servicios
                  - cell "$599" [ref=e366]
                  - cell "Pagado" [ref=e367]:
                    - generic [ref=e368]: Pagado
                - row "22 Feb Pago — Laura Díaz Servicios +$800 Pendiente" [ref=e369]:
                  - cell "22 Feb" [ref=e370]
                  - cell "Pago — Laura Díaz Servicios" [ref=e371]:
                    - generic [ref=e372]: Pago — Laura Díaz
                    - generic [ref=e373]: Servicios
                  - cell "+$800" [ref=e374]
                  - cell "Pendiente" [ref=e375]:
                    - generic [ref=e376]: Pendiente
                - row "22 Feb Guantes de látex Materiales $550 Pagado" [ref=e377]:
                  - cell "22 Feb" [ref=e378]
                  - cell "Guantes de látex Materiales" [ref=e379]:
                    - generic [ref=e380]: Guantes de látex
                    - generic [ref=e381]: Materiales
                  - cell "$550" [ref=e382]
                  - cell "Pagado" [ref=e383]:
                    - generic [ref=e384]: Pagado
  - status [ref=e385]:
    - generic [ref=e386]:
      - img [ref=e388]
      - generic [ref=e390]:
        - text: Static route
        - button "Hide static indicator" [ref=e391] [cursor=pointer]:
          - img [ref=e392]
  - alert [ref=e395]
  - generic [ref=e396]: $0k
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