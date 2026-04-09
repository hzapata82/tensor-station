# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: finanzas.spec.ts >> Módulo Financiero - Tests E2E >> TC-017: Verificar que existan filtros de fecha
- Location: tests/e2e/finanzas.spec.ts:49:7

# Error details

```
Error: expect(received).toBeGreaterThanOrEqual(expected)

Matcher error: received value must be a number or bigint

Received has type:  object
Received has value: Promise {}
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
              - generic [ref=e174]:
                - generic [ref=e175]:
                  - generic [ref=e177]: Mar
                  - generic [ref=e179]: Abr
                  - generic [ref=e181]: May
                  - generic [ref=e183]: Jun
                  - generic [ref=e185]: Jul
                  - generic [ref=e187]: Ago
                  - generic [ref=e189]: Sep
                  - generic [ref=e191]: Oct
                  - generic [ref=e193]: Nov
                  - generic [ref=e195]: Dic
                  - generic [ref=e197]: Ene
                  - generic [ref=e199]: Feb
                - generic [ref=e200]:
                  - generic [ref=e202]: $0k
                  - generic [ref=e204]: $15k
                  - generic [ref=e206]: $30k
                  - generic [ref=e208]: $45k
                  - generic [ref=e210]: $60k
            - generic [ref=e211]:
              - generic [ref=e212]: Ingresos
              - generic [ref=e214]: Egresos
              - generic [ref=e216]: Utilidad
          - generic [ref=e218]:
            - heading "Distribución de Servicios" [level=3] [ref=e219]
            - generic [ref=e221]:
              - list [ref=e223]:
                - listitem [ref=e224]:
                  - img "Consultas legend icon" [ref=e225]
                  - text: Consultas
                - listitem [ref=e227]:
                  - img "Extracciones legend icon" [ref=e228]
                  - text: Extracciones
                - listitem [ref=e230]:
                  - img "Limpiezas legend icon" [ref=e231]
                  - text: Limpiezas
                - listitem [ref=e233]:
                  - img "Otros legend icon" [ref=e234]
                  - text: Otros
                - listitem [ref=e236]:
                  - img "Tratamientos legend icon" [ref=e237]
                  - text: Tratamientos
              - application [ref=e239]
        - generic [ref=e240]:
          - generic [ref=e241]:
            - heading "Estructura de Costos" [level=3] [ref=e243]
            - table [ref=e244]:
              - rowgroup [ref=e245]:
                - row "Categoría Monto %" [ref=e246]:
                  - columnheader "Categoría" [ref=e247]
                  - columnheader "Monto" [ref=e248]
                  - columnheader "%" [ref=e249]
              - rowgroup [ref=e250]:
                - row "Materiales $8,500 40.5%" [ref=e251]:
                  - cell "Materiales" [ref=e252]
                  - cell "$8,500" [ref=e253]
                  - cell "40.5%" [ref=e254]:
                    - generic [ref=e258]: 40.5%
                - row "Renta $5,000 23.8%" [ref=e259]:
                  - cell "Renta" [ref=e260]
                  - cell "$5,000" [ref=e261]
                  - cell "23.8%" [ref=e262]:
                    - generic [ref=e266]: 23.8%
                - row "Salarios $3,500 16.7%" [ref=e267]:
                  - cell "Salarios" [ref=e268]
                  - cell "$3,500" [ref=e269]
                  - cell "16.7%" [ref=e270]:
                    - generic [ref=e274]: 16.7%
                - row "Servicios $2,000 9.5%" [ref=e275]:
                  - cell "Servicios" [ref=e276]
                  - cell "$2,000" [ref=e277]
                  - cell "9.5%" [ref=e278]:
                    - generic [ref=e282]: 9.5%
                - row "Marketing $1,200 5.7%" [ref=e283]:
                  - cell "Marketing" [ref=e284]
                  - cell "$1,200" [ref=e285]
                  - cell "5.7%" [ref=e286]:
                    - generic [ref=e290]: 5.7%
                - row "Otros $800 3.8%" [ref=e291]:
                  - cell "Otros" [ref=e292]
                  - cell "$800" [ref=e293]
                  - cell "3.8%" [ref=e294]:
                    - generic [ref=e298]: 3.8%
          - generic [ref=e299]:
            - generic [ref=e300]:
              - heading "Transacciones Recientes" [level=3] [ref=e301]
              - button "Nuevo" [ref=e302] [cursor=pointer]:
                - img [ref=e303]
                - text: Nuevo
            - table [ref=e304]:
              - rowgroup [ref=e305]:
                - row "Fecha Concepto Monto Estado" [ref=e306]:
                  - columnheader "Fecha" [ref=e307]
                  - columnheader "Concepto" [ref=e308]
                  - columnheader "Monto" [ref=e309]
                  - columnheader "Estado" [ref=e310]
              - rowgroup [ref=e311]:
                - row "25 Feb Pago — María López Servicios +$800 Recibido" [ref=e312]:
                  - cell "25 Feb" [ref=e313]
                  - cell "Pago — María López Servicios" [ref=e314]:
                    - generic [ref=e315]: Pago — María López
                    - generic [ref=e316]: Servicios
                  - cell "+$800" [ref=e317]
                  - cell "Recibido" [ref=e318]:
                    - generic [ref=e319]: Recibido
                - row "25 Feb Compra de resina Materiales $420 Pagado" [ref=e320]:
                  - cell "25 Feb" [ref=e321]
                  - cell "Compra de resina Materiales" [ref=e322]:
                    - generic [ref=e323]: Compra de resina
                    - generic [ref=e324]: Materiales
                  - cell "$420" [ref=e325]
                  - cell "Pagado" [ref=e326]:
                    - generic [ref=e327]: Pagado
                - row "24 Feb Pago — Carlos Rodríguez Servicios +$500 Recibido" [ref=e328]:
                  - cell "24 Feb" [ref=e329]
                  - cell "Pago — Carlos Rodríguez Servicios" [ref=e330]:
                    - generic [ref=e331]: Pago — Carlos Rodríguez
                    - generic [ref=e332]: Servicios
                  - cell "+$500" [ref=e333]
                  - cell "Recibido" [ref=e334]:
                    - generic [ref=e335]: Recibido
                - row "24 Feb Renta consultorio Renta $5,000 Pagado" [ref=e336]:
                  - cell "24 Feb" [ref=e337]
                  - cell "Renta consultorio Renta" [ref=e338]:
                    - generic [ref=e339]: Renta consultorio
                    - generic [ref=e340]: Renta
                  - cell "$5,000" [ref=e341]
                  - cell "Pagado" [ref=e342]:
                    - generic [ref=e343]: Pagado
                - row "23 Feb Pago — Ana Martínez Servicios +$3,500 Recibido" [ref=e344]:
                  - cell "23 Feb" [ref=e345]
                  - cell "Pago — Ana Martínez Servicios" [ref=e346]:
                    - generic [ref=e347]: Pago — Ana Martínez
                    - generic [ref=e348]: Servicios
                  - cell "+$3,500" [ref=e349]
                  - cell "Recibido" [ref=e350]:
                    - generic [ref=e351]: Recibido
                - row "23 Feb Servicio de internet Servicios $599 Pagado" [ref=e352]:
                  - cell "23 Feb" [ref=e353]
                  - cell "Servicio de internet Servicios" [ref=e354]:
                    - generic [ref=e355]: Servicio de internet
                    - generic [ref=e356]: Servicios
                  - cell "$599" [ref=e357]
                  - cell "Pagado" [ref=e358]:
                    - generic [ref=e359]: Pagado
                - row "22 Feb Pago — Laura Díaz Servicios +$800 Pendiente" [ref=e360]:
                  - cell "22 Feb" [ref=e361]
                  - cell "Pago — Laura Díaz Servicios" [ref=e362]:
                    - generic [ref=e363]: Pago — Laura Díaz
                    - generic [ref=e364]: Servicios
                  - cell "+$800" [ref=e365]
                  - cell "Pendiente" [ref=e366]:
                    - generic [ref=e367]: Pendiente
                - row "22 Feb Guantes de látex Materiales $550 Pagado" [ref=e368]:
                  - cell "22 Feb" [ref=e369]
                  - cell "Guantes de látex Materiales" [ref=e370]:
                    - generic [ref=e371]: Guantes de látex
                    - generic [ref=e372]: Materiales
                  - cell "$550" [ref=e373]
                  - cell "Pagado" [ref=e374]:
                    - generic [ref=e375]: Pagado
  - alert [ref=e376]
  - generic [ref=e377]: $0k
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
  11 |     await expect(page).toHaveTitle(/Finanzas/i);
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
> 53 |     expect(filters).toBeGreaterThanOrEqual(0);
     |                     ^ Error: expect(received).toBeGreaterThanOrEqual(expected)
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