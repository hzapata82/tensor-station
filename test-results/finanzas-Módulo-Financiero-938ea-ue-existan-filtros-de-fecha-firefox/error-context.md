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
              - generic [ref=e240]:
                - generic [ref=e241]:
                  - generic [ref=e243]: Mar
                  - generic [ref=e245]: Abr
                  - generic [ref=e247]: May
                  - generic [ref=e249]: Jun
                  - generic [ref=e251]: Jul
                  - generic [ref=e253]: Ago
                  - generic [ref=e255]: Sep
                  - generic [ref=e257]: Oct
                  - generic [ref=e259]: Nov
                  - generic [ref=e261]: Dic
                  - generic [ref=e263]: Ene
                  - generic [ref=e265]: Feb
                - generic [ref=e266]:
                  - generic [ref=e268]: $0k
                  - generic [ref=e270]: $15k
                  - generic [ref=e272]: $30k
                  - generic [ref=e274]: $45k
                  - generic [ref=e276]: $60k
            - generic [ref=e277]:
              - generic [ref=e278]: Ingresos
              - generic [ref=e280]: Egresos
              - generic [ref=e282]: Utilidad
          - generic [ref=e284]:
            - heading "Distribución de Servicios" [level=3] [ref=e285]
            - generic [ref=e287]:
              - list [ref=e289]:
                - listitem [ref=e290]:
                  - img "Consultas legend icon" [ref=e291]
                  - text: Consultas
                - listitem [ref=e293]:
                  - img "Extracciones legend icon" [ref=e294]
                  - text: Extracciones
                - listitem [ref=e296]:
                  - img "Limpiezas legend icon" [ref=e297]
                  - text: Limpiezas
                - listitem [ref=e299]:
                  - img "Otros legend icon" [ref=e300]
                  - text: Otros
                - listitem [ref=e302]:
                  - img "Tratamientos legend icon" [ref=e303]
                  - text: Tratamientos
              - application [ref=e305]
        - generic [ref=e306]:
          - generic [ref=e307]:
            - heading "Estructura de Costos" [level=3] [ref=e309]
            - table [ref=e310]:
              - rowgroup [ref=e311]:
                - row "Categoría Monto %" [ref=e312]:
                  - columnheader "Categoría" [ref=e313]
                  - columnheader "Monto" [ref=e314]
                  - columnheader "%" [ref=e315]
              - rowgroup [ref=e316]:
                - row "Materiales $8,500 40.5%" [ref=e317]:
                  - cell "Materiales" [ref=e318]
                  - cell "$8,500" [ref=e319]
                  - cell "40.5%" [ref=e320]:
                    - generic [ref=e324]: 40.5%
                - row "Renta $5,000 23.8%" [ref=e325]:
                  - cell "Renta" [ref=e326]
                  - cell "$5,000" [ref=e327]
                  - cell "23.8%" [ref=e328]:
                    - generic [ref=e332]: 23.8%
                - row "Salarios $3,500 16.7%" [ref=e333]:
                  - cell "Salarios" [ref=e334]
                  - cell "$3,500" [ref=e335]
                  - cell "16.7%" [ref=e336]:
                    - generic [ref=e340]: 16.7%
                - row "Servicios $2,000 9.5%" [ref=e341]:
                  - cell "Servicios" [ref=e342]
                  - cell "$2,000" [ref=e343]
                  - cell "9.5%" [ref=e344]:
                    - generic [ref=e348]: 9.5%
                - row "Marketing $1,200 5.7%" [ref=e349]:
                  - cell "Marketing" [ref=e350]
                  - cell "$1,200" [ref=e351]
                  - cell "5.7%" [ref=e352]:
                    - generic [ref=e356]: 5.7%
                - row "Otros $800 3.8%" [ref=e357]:
                  - cell "Otros" [ref=e358]
                  - cell "$800" [ref=e359]
                  - cell "3.8%" [ref=e360]:
                    - generic [ref=e364]: 3.8%
          - generic [ref=e365]:
            - generic [ref=e366]:
              - heading "Transacciones Recientes" [level=3] [ref=e367]
              - button "Nuevo" [ref=e368] [cursor=pointer]:
                - img [ref=e369]
                - text: Nuevo
            - table [ref=e372]:
              - rowgroup [ref=e373]:
                - row "Fecha Concepto Monto Estado" [ref=e374]:
                  - columnheader "Fecha" [ref=e375]
                  - columnheader "Concepto" [ref=e376]
                  - columnheader "Monto" [ref=e377]
                  - columnheader "Estado" [ref=e378]
              - rowgroup [ref=e379]:
                - row "25 Feb Pago — María López Servicios +$800 Recibido" [ref=e380]:
                  - cell "25 Feb" [ref=e381]
                  - cell "Pago — María López Servicios" [ref=e382]:
                    - generic [ref=e383]: Pago — María López
                    - generic [ref=e384]: Servicios
                  - cell "+$800" [ref=e385]
                  - cell "Recibido" [ref=e386]:
                    - generic [ref=e387]: Recibido
                - row "25 Feb Compra de resina Materiales $420 Pagado" [ref=e388]:
                  - cell "25 Feb" [ref=e389]
                  - cell "Compra de resina Materiales" [ref=e390]:
                    - generic [ref=e391]: Compra de resina
                    - generic [ref=e392]: Materiales
                  - cell "$420" [ref=e393]
                  - cell "Pagado" [ref=e394]:
                    - generic [ref=e395]: Pagado
                - row "24 Feb Pago — Carlos Rodríguez Servicios +$500 Recibido" [ref=e396]:
                  - cell "24 Feb" [ref=e397]
                  - cell "Pago — Carlos Rodríguez Servicios" [ref=e398]:
                    - generic [ref=e399]: Pago — Carlos Rodríguez
                    - generic [ref=e400]: Servicios
                  - cell "+$500" [ref=e401]
                  - cell "Recibido" [ref=e402]:
                    - generic [ref=e403]: Recibido
                - row "24 Feb Renta consultorio Renta $5,000 Pagado" [ref=e404]:
                  - cell "24 Feb" [ref=e405]
                  - cell "Renta consultorio Renta" [ref=e406]:
                    - generic [ref=e407]: Renta consultorio
                    - generic [ref=e408]: Renta
                  - cell "$5,000" [ref=e409]
                  - cell "Pagado" [ref=e410]:
                    - generic [ref=e411]: Pagado
                - row "23 Feb Pago — Ana Martínez Servicios +$3,500 Recibido" [ref=e412]:
                  - cell "23 Feb" [ref=e413]
                  - cell "Pago — Ana Martínez Servicios" [ref=e414]:
                    - generic [ref=e415]: Pago — Ana Martínez
                    - generic [ref=e416]: Servicios
                  - cell "+$3,500" [ref=e417]
                  - cell "Recibido" [ref=e418]:
                    - generic [ref=e419]: Recibido
                - row "23 Feb Servicio de internet Servicios $599 Pagado" [ref=e420]:
                  - cell "23 Feb" [ref=e421]
                  - cell "Servicio de internet Servicios" [ref=e422]:
                    - generic [ref=e423]: Servicio de internet
                    - generic [ref=e424]: Servicios
                  - cell "$599" [ref=e425]
                  - cell "Pagado" [ref=e426]:
                    - generic [ref=e427]: Pagado
                - row "22 Feb Pago — Laura Díaz Servicios +$800 Pendiente" [ref=e428]:
                  - cell "22 Feb" [ref=e429]
                  - cell "Pago — Laura Díaz Servicios" [ref=e430]:
                    - generic [ref=e431]: Pago — Laura Díaz
                    - generic [ref=e432]: Servicios
                  - cell "+$800" [ref=e433]
                  - cell "Pendiente" [ref=e434]:
                    - generic [ref=e435]: Pendiente
                - row "22 Feb Guantes de látex Materiales $550 Pagado" [ref=e436]:
                  - cell "22 Feb" [ref=e437]
                  - cell "Guantes de látex Materiales" [ref=e438]:
                    - generic [ref=e439]: Guantes de látex
                    - generic [ref=e440]: Materiales
                  - cell "$550" [ref=e441]
                  - cell "Pagado" [ref=e442]:
                    - generic [ref=e443]: Pagado
  - status [ref=e444]:
    - generic [ref=e445]:
      - img [ref=e447]
      - generic [ref=e449]:
        - text: Static route
        - button "Hide static indicator" [ref=e450] [cursor=pointer]:
          - img [ref=e451]
  - alert [ref=e454]
  - generic [ref=e455]: $0k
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