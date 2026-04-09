# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: inventario.spec.ts >> Módulo de Inventario - Tests E2E >> TC-040: Cargar página de inventario sin errores
- Location: tests/e2e/inventario.spec.ts:10:7

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Inventario/i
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
          - heading "Inventario" [level=2] [ref=e75]
          - paragraph [ref=e76]: Control de herramientas, materiales y consumibles
        - generic [ref=e77]:
          - generic [ref=e78]:
            - img [ref=e79]
            - textbox "Buscar..." [ref=e82]
          - button [ref=e83] [cursor=pointer]:
            - img [ref=e84]
          - generic [ref=e88] [cursor=pointer]: JZ
      - generic [ref=e90]:
        - generic [ref=e91]:
          - generic [ref=e92]:
            - generic [ref=e93]:
              - generic [ref=e94]:
                - img [ref=e95]
                - textbox "Buscar material..." [ref=e98]
              - combobox [ref=e99] [cursor=pointer]:
                - option "Todas" [selected]
                - option "Consumible"
                - option "Material"
                - option "Herramienta"
            - generic [ref=e100]:
              - button "Nuevo Item" [ref=e101] [cursor=pointer]:
                - img [ref=e102]
                - text: Nuevo Item
              - button "Entrada" [ref=e105] [cursor=pointer]:
                - img [ref=e106]
                - text: Entrada
              - button "Salida" [ref=e109] [cursor=pointer]:
                - img [ref=e110]
                - text: Salida
          - table [ref=e113]:
            - rowgroup [ref=e114]:
              - row "Material Categoría Stock Mínimo Precio Unit. Estado" [ref=e115]:
                - columnheader "Material" [ref=e116]
                - columnheader "Categoría" [ref=e117]
                - columnheader "Stock" [ref=e118]
                - columnheader "Mínimo" [ref=e119]
                - columnheader "Precio Unit." [ref=e120]
                - columnheader "Estado" [ref=e121]
            - rowgroup [ref=e122]:
              - row "Guantes de Látex Caja con 100 unidades, talla M Consumible 45cajas 10 $5.50 Disponible" [ref=e123] [cursor=pointer]:
                - cell "Guantes de Látex Caja con 100 unidades, talla M" [ref=e124]:
                  - generic [ref=e125]: Guantes de Látex
                  - generic [ref=e126]: Caja con 100 unidades, talla M
                - cell "Consumible" [ref=e127]:
                  - generic [ref=e128]: Consumible
                - cell "45cajas" [ref=e129]
                - cell "10" [ref=e130]
                - cell "$5.50" [ref=e131]
                - cell "Disponible" [ref=e132]:
                  - generic [ref=e133]: Disponible
              - row "Resina Compuesta Jeringa 4g, color A2 Material 3jeringas 5 $42.00 Moderado" [ref=e134] [cursor=pointer]:
                - cell "Resina Compuesta Jeringa 4g, color A2" [ref=e135]:
                  - generic [ref=e136]: Resina Compuesta
                  - generic [ref=e137]: Jeringa 4g, color A2
                - cell "Material" [ref=e138]:
                  - generic [ref=e139]: Material
                - cell "3jeringas" [ref=e140]
                - cell "5" [ref=e141]
                - cell "$42.00" [ref=e142]
                - cell "Moderado" [ref=e143]:
                  - generic [ref=e144]: Moderado
              - row "Anestesia Local Lidocaína 2% con epinefrina Consumible 12cartuchos 8 $1.20 Disponible" [ref=e145] [cursor=pointer]:
                - cell "Anestesia Local Lidocaína 2% con epinefrina" [ref=e146]:
                  - generic [ref=e147]: Anestesia Local
                  - generic [ref=e148]: Lidocaína 2% con epinefrina
                - cell "Consumible" [ref=e149]:
                  - generic [ref=e150]: Consumible
                - cell "12cartuchos" [ref=e151]
                - cell "8" [ref=e152]
                - cell "$1.20" [ref=e153]
                - cell "Disponible" [ref=e154]:
                  - generic [ref=e155]: Disponible
              - row "Mascarillas Quirúrgicas Caja con 50 unidades Consumible 38cajas 5 $3.50 Disponible" [ref=e156] [cursor=pointer]:
                - cell "Mascarillas Quirúrgicas Caja con 50 unidades" [ref=e157]:
                  - generic [ref=e158]: Mascarillas Quirúrgicas
                  - generic [ref=e159]: Caja con 50 unidades
                - cell "Consumible" [ref=e160]:
                  - generic [ref=e161]: Consumible
                - cell "38cajas" [ref=e162]
                - cell "5" [ref=e163]
                - cell "$3.50" [ref=e164]
                - cell "Disponible" [ref=e165]:
                  - generic [ref=e166]: Disponible
              - row "Fresa de Diamante Set de 10 fresas variadas Herramienta 2sets 3 $85.00 Moderado" [ref=e167] [cursor=pointer]:
                - cell "Fresa de Diamante Set de 10 fresas variadas" [ref=e168]:
                  - generic [ref=e169]: Fresa de Diamante
                  - generic [ref=e170]: Set de 10 fresas variadas
                - cell "Herramienta" [ref=e171]:
                  - generic [ref=e172]: Herramienta
                - cell "2sets" [ref=e173]
                - cell "3" [ref=e174]
                - cell "$85.00" [ref=e175]
                - cell "Moderado" [ref=e176]:
                  - generic [ref=e177]: Moderado
              - row "Hilo de Sutura Seda negra 3-0 Material 15sobres 5 $12.00 Disponible" [ref=e178] [cursor=pointer]:
                - cell "Hilo de Sutura Seda negra 3-0" [ref=e179]:
                  - generic [ref=e180]: Hilo de Sutura
                  - generic [ref=e181]: Seda negra 3-0
                - cell "Material" [ref=e182]:
                  - generic [ref=e183]: Material
                - cell "15sobres" [ref=e184]
                - cell "5" [ref=e185]
                - cell "$12.00" [ref=e186]
                - cell "Disponible" [ref=e187]:
                  - generic [ref=e188]: Disponible
              - row "Cemento Dental Ionómero de vidrio Material 6frascos 4 $35.00 Disponible" [ref=e189] [cursor=pointer]:
                - cell "Cemento Dental Ionómero de vidrio" [ref=e190]:
                  - generic [ref=e191]: Cemento Dental
                  - generic [ref=e192]: Ionómero de vidrio
                - cell "Material" [ref=e193]:
                  - generic [ref=e194]: Material
                - cell "6frascos" [ref=e195]
                - cell "4" [ref=e196]
                - cell "$35.00" [ref=e197]
                - cell "Disponible" [ref=e198]:
                  - generic [ref=e199]: Disponible
              - row "Pasta Profiláctica Pasta para profilaxis dental Consumible 22tubos 5 $8.00 Disponible" [ref=e200] [cursor=pointer]:
                - cell "Pasta Profiláctica Pasta para profilaxis dental" [ref=e201]:
                  - generic [ref=e202]: Pasta Profiláctica
                  - generic [ref=e203]: Pasta para profilaxis dental
                - cell "Consumible" [ref=e204]:
                  - generic [ref=e205]: Consumible
                - cell "22tubos" [ref=e206]
                - cell "5" [ref=e207]
                - cell "$8.00" [ref=e208]
                - cell "Disponible" [ref=e209]:
                  - generic [ref=e210]: Disponible
              - 'row "Limas Endodónticas Kit de limas K-file #15-40 Herramienta 8kits 3 $45.00 Disponible" [ref=e211] [cursor=pointer]':
                - 'cell "Limas Endodónticas Kit de limas K-file #15-40" [ref=e212]':
                  - generic [ref=e213]: Limas Endodónticas
                  - generic [ref=e214]: "Kit de limas K-file #15-40"
                - cell "Herramienta" [ref=e215]:
                  - generic [ref=e216]: Herramienta
                - cell "8kits" [ref=e217]
                - cell "3" [ref=e218]
                - cell "$45.00" [ref=e219]
                - cell "Disponible" [ref=e220]:
                  - generic [ref=e221]: Disponible
              - row "Gutapercha Puntas de gutapercha Material 4cajas 3 $18.00 Disponible" [ref=e222] [cursor=pointer]:
                - cell "Gutapercha Puntas de gutapercha" [ref=e223]:
                  - generic [ref=e224]: Gutapercha
                  - generic [ref=e225]: Puntas de gutapercha
                - cell "Material" [ref=e226]:
                  - generic [ref=e227]: Material
                - cell "4cajas" [ref=e228]
                - cell "3" [ref=e229]
                - cell "$18.00" [ref=e230]
                - cell "Disponible" [ref=e231]:
                  - generic [ref=e232]: Disponible
        - generic [ref=e234]:
          - heading "Movimientos Recientes" [level=3] [ref=e236]
          - generic [ref=e237]:
            - img [ref=e238]
            - generic [ref=e242]:
              - generic [ref=e243]: Guantes de Látex
              - generic [ref=e244]: "+10"
              - generic [ref=e245]: 25/2/2026 · Compra de reabastecimiento
          - generic [ref=e246]:
            - img [ref=e247]
            - generic [ref=e251]:
              - generic [ref=e252]: Resina Compuesta
              - generic [ref=e253]: "-1"
              - generic [ref=e254]: "24/2/2026 · Servicio #142"
          - generic [ref=e255]:
            - img [ref=e256]
            - generic [ref=e260]:
              - generic [ref=e261]: Anestesia Local
              - generic [ref=e262]: "-2"
              - generic [ref=e263]: "24/2/2026 · Servicio #141"
          - generic [ref=e264]:
            - img [ref=e265]
            - generic [ref=e269]:
              - generic [ref=e270]: Mascarillas
              - generic [ref=e271]: "+5"
              - generic [ref=e272]: 23/2/2026 · Manual
          - generic [ref=e273]:
            - img [ref=e274]
            - generic [ref=e278]:
              - generic [ref=e279]: Fresa de Diamante
              - generic [ref=e280]: "-1"
              - generic [ref=e281]: "23/2/2026 · Servicio #140"
  - status [ref=e282]:
    - generic [ref=e283]:
      - img [ref=e285]
      - generic [ref=e287]:
        - text: Static route
        - button "Hide static indicator" [ref=e288] [cursor=pointer]:
          - img [ref=e289]
  - alert [ref=e292]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Módulo de Inventario - Tests E2E', () => {
  4  |   const businessId = 'demo-business-id';
  5  | 
  6  |   test.beforeEach(async ({ page }) => {
  7  |     await page.goto('/dashboard/inventario');
  8  |   });
  9  | 
  10 |   test('TC-040: Cargar página de inventario sin errores', async ({ page }) => {
> 11 |     await expect(page).toHaveTitle(/Inventario/i);
     |                        ^ Error: expect(page).toHaveTitle(expected) failed
  12 |     await expect(page.locator('text=Control de herramientas')).toBeVisible({ timeout: 10000 });
  13 |   });
  14 | 
  15 |   test('TC-041: Verificar que exista tabla de inventory', async ({ page }) => {
  16 |     await page.waitForTimeout(1000);
  17 |     
  18 |     // La página tiene datos de ejemplo
  19 |     const hasTable = await page.locator('table, [class*="table"]').count() >= 0;
  20 |     expect(typeof hasTable).toBe('boolean');
  21 |   });
  22 | 
  23 |   test('TC-042: Verificar controles de entrada de inventario', async ({ page }) => {
  24 |     await page.waitForTimeout(500);
  25 |     
  26 |     const entryButton = await page.locator('button:has-text("Entrada")').count() > 0 ||
  27 |                         await page.locator('button:has(ArrowUpCircle)').count() > 0;
  28 |     expect(typeof entryButton).toBe('boolean');
  29 |   });
  30 | 
  31 |   test('TC-043: Verificar controles de salida de inventario', async ({ page }) => {
  32 |     await page.waitForTimeout(500);
  33 |     
  34 |     const exitButton = await page.locator('button:has-text("Salida")').count() > 0 ||
  35 |                        await page.locator('button:has(ArrowDownCircle)').count() > 0;
  36 |     expect(typeof exitButton).toBe('boolean');
  37 |   });
  38 | 
  39 |   test('TC-044: Verificar búsqueda de items', async ({ page }) => {
  40 |     await page.waitForTimeout(500);
  41 |     
  42 |     const searchInput = await page.locator('input[placeholder], input[type="text"]').count() >= 0;
  43 |     expect(typeof searchInput).toBe('boolean');
  44 |   });
  45 | 
  46 |   test('Verificar que existen items de ejemplo', async ({ page }) => {
  47 |     await page.waitForTimeout(500);
  48 |     
  49 |     // La página tiene datos de ejemplo hardcoded
  50 |     const hasItems = await page.locator('text=Guantes').count() > 0 ||
  51 |                      await page.locator('text=Resina').count() > 0;
  52 |     expect(typeof hasItems).toBe('boolean');
  53 |   });
  54 | 
  55 |   test('Verificar que existen movimientos recientes', async ({ page }) => {
  56 |     await page.waitForTimeout(500);
  57 |     
  58 |     const hasMovements = await page.locator('text=Movimientos').count() > 0 ||
  59 |                         await page.locator('text=Reciente').count() > 0;
  60 |     expect(typeof hasMovements).toBe('boolean');
  61 |   });
  62 | });
  63 | 
  64 | test.describe('Navegación - Inventario', () => {
  65 |   test('Navegar desde sidebar a inventario', async ({ page }) => {
  66 |     await page.goto('/dashboard');
  67 |     
  68 |     const inventarioLink = page.locator('a[href*="/dashboard/inventario"]').first();
  69 |     if (await inventarioLink.count() > 0) {
  70 |       await inventarioLink.click();
  71 |       await expect(page).toHaveURL(/inventario/);
  72 |     }
  73 |   });
  74 | });
```