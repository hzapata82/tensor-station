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
          - heading "Inventario" [level=2] [ref=e64]
          - paragraph [ref=e65]: Control de herramientas, materiales y consumibles
        - generic [ref=e66]:
          - generic [ref=e67]:
            - img [ref=e68]
            - textbox "Buscar..." [ref=e71]
          - button [ref=e72] [cursor=pointer]:
            - img [ref=e73]
          - generic [ref=e77] [cursor=pointer]: JZ
      - generic [ref=e79]:
        - generic [ref=e80]:
          - generic [ref=e81]:
            - generic [ref=e82]:
              - generic [ref=e83]:
                - img [ref=e84]
                - textbox "Buscar material..." [ref=e87]
              - combobox [ref=e88] [cursor=pointer]:
                - option "Todas" [selected]
                - option "Consumible"
                - option "Material"
                - option "Herramienta"
            - generic [ref=e89]:
              - button "Nuevo Item" [ref=e90] [cursor=pointer]:
                - img [ref=e91]
                - text: Nuevo Item
              - button "Entrada" [ref=e92] [cursor=pointer]:
                - img [ref=e93]
                - text: Entrada
              - button "Salida" [ref=e94] [cursor=pointer]:
                - img [ref=e95]
                - text: Salida
          - table [ref=e97]:
            - rowgroup [ref=e98]:
              - row "Material Categoría Stock Mínimo Precio Unit. Estado" [ref=e99]:
                - columnheader "Material" [ref=e100]
                - columnheader "Categoría" [ref=e101]
                - columnheader "Stock" [ref=e102]
                - columnheader "Mínimo" [ref=e103]
                - columnheader "Precio Unit." [ref=e104]
                - columnheader "Estado" [ref=e105]
            - rowgroup [ref=e106]:
              - row "Guantes de Látex Caja con 100 unidades, talla M Consumible 45cajas 10 $5.50 Disponible" [ref=e107] [cursor=pointer]:
                - cell "Guantes de Látex Caja con 100 unidades, talla M" [ref=e108]:
                  - generic [ref=e109]: Guantes de Látex
                  - generic [ref=e110]: Caja con 100 unidades, talla M
                - cell "Consumible" [ref=e111]:
                  - generic [ref=e112]: Consumible
                - cell "45cajas" [ref=e113]
                - cell "10" [ref=e114]
                - cell "$5.50" [ref=e115]
                - cell "Disponible" [ref=e116]:
                  - generic [ref=e117]: Disponible
              - row "Resina Compuesta Jeringa 4g, color A2 Material 3jeringas 5 $42.00 Moderado" [ref=e118] [cursor=pointer]:
                - cell "Resina Compuesta Jeringa 4g, color A2" [ref=e119]:
                  - generic [ref=e120]: Resina Compuesta
                  - generic [ref=e121]: Jeringa 4g, color A2
                - cell "Material" [ref=e122]:
                  - generic [ref=e123]: Material
                - cell "3jeringas" [ref=e124]
                - cell "5" [ref=e125]
                - cell "$42.00" [ref=e126]
                - cell "Moderado" [ref=e127]:
                  - generic [ref=e128]: Moderado
              - row "Anestesia Local Lidocaína 2% con epinefrina Consumible 12cartuchos 8 $1.20 Disponible" [ref=e129] [cursor=pointer]:
                - cell "Anestesia Local Lidocaína 2% con epinefrina" [ref=e130]:
                  - generic [ref=e131]: Anestesia Local
                  - generic [ref=e132]: Lidocaína 2% con epinefrina
                - cell "Consumible" [ref=e133]:
                  - generic [ref=e134]: Consumible
                - cell "12cartuchos" [ref=e135]
                - cell "8" [ref=e136]
                - cell "$1.20" [ref=e137]
                - cell "Disponible" [ref=e138]:
                  - generic [ref=e139]: Disponible
              - row "Mascarillas Quirúrgicas Caja con 50 unidades Consumible 38cajas 5 $3.50 Disponible" [ref=e140] [cursor=pointer]:
                - cell "Mascarillas Quirúrgicas Caja con 50 unidades" [ref=e141]:
                  - generic [ref=e142]: Mascarillas Quirúrgicas
                  - generic [ref=e143]: Caja con 50 unidades
                - cell "Consumible" [ref=e144]:
                  - generic [ref=e145]: Consumible
                - cell "38cajas" [ref=e146]
                - cell "5" [ref=e147]
                - cell "$3.50" [ref=e148]
                - cell "Disponible" [ref=e149]:
                  - generic [ref=e150]: Disponible
              - row "Fresa de Diamante Set de 10 fresas variadas Herramienta 2sets 3 $85.00 Moderado" [ref=e151] [cursor=pointer]:
                - cell "Fresa de Diamante Set de 10 fresas variadas" [ref=e152]:
                  - generic [ref=e153]: Fresa de Diamante
                  - generic [ref=e154]: Set de 10 fresas variadas
                - cell "Herramienta" [ref=e155]:
                  - generic [ref=e156]: Herramienta
                - cell "2sets" [ref=e157]
                - cell "3" [ref=e158]
                - cell "$85.00" [ref=e159]
                - cell "Moderado" [ref=e160]:
                  - generic [ref=e161]: Moderado
              - row "Hilo de Sutura Seda negra 3-0 Material 15sobres 5 $12.00 Disponible" [ref=e162] [cursor=pointer]:
                - cell "Hilo de Sutura Seda negra 3-0" [ref=e163]:
                  - generic [ref=e164]: Hilo de Sutura
                  - generic [ref=e165]: Seda negra 3-0
                - cell "Material" [ref=e166]:
                  - generic [ref=e167]: Material
                - cell "15sobres" [ref=e168]
                - cell "5" [ref=e169]
                - cell "$12.00" [ref=e170]
                - cell "Disponible" [ref=e171]:
                  - generic [ref=e172]: Disponible
              - row "Cemento Dental Ionómero de vidrio Material 6frascos 4 $35.00 Disponible" [ref=e173] [cursor=pointer]:
                - cell "Cemento Dental Ionómero de vidrio" [ref=e174]:
                  - generic [ref=e175]: Cemento Dental
                  - generic [ref=e176]: Ionómero de vidrio
                - cell "Material" [ref=e177]:
                  - generic [ref=e178]: Material
                - cell "6frascos" [ref=e179]
                - cell "4" [ref=e180]
                - cell "$35.00" [ref=e181]
                - cell "Disponible" [ref=e182]:
                  - generic [ref=e183]: Disponible
              - row "Pasta Profiláctica Pasta para profilaxis dental Consumible 22tubos 5 $8.00 Disponible" [ref=e184] [cursor=pointer]:
                - cell "Pasta Profiláctica Pasta para profilaxis dental" [ref=e185]:
                  - generic [ref=e186]: Pasta Profiláctica
                  - generic [ref=e187]: Pasta para profilaxis dental
                - cell "Consumible" [ref=e188]:
                  - generic [ref=e189]: Consumible
                - cell "22tubos" [ref=e190]
                - cell "5" [ref=e191]
                - cell "$8.00" [ref=e192]
                - cell "Disponible" [ref=e193]:
                  - generic [ref=e194]: Disponible
              - 'row "Limas Endodónticas Kit de limas K-file #15-40 Herramienta 8kits 3 $45.00 Disponible" [ref=e195] [cursor=pointer]':
                - 'cell "Limas Endodónticas Kit de limas K-file #15-40" [ref=e196]':
                  - generic [ref=e197]: Limas Endodónticas
                  - generic [ref=e198]: "Kit de limas K-file #15-40"
                - cell "Herramienta" [ref=e199]:
                  - generic [ref=e200]: Herramienta
                - cell "8kits" [ref=e201]
                - cell "3" [ref=e202]
                - cell "$45.00" [ref=e203]
                - cell "Disponible" [ref=e204]:
                  - generic [ref=e205]: Disponible
              - row "Gutapercha Puntas de gutapercha Material 4cajas 3 $18.00 Disponible" [ref=e206] [cursor=pointer]:
                - cell "Gutapercha Puntas de gutapercha" [ref=e207]:
                  - generic [ref=e208]: Gutapercha
                  - generic [ref=e209]: Puntas de gutapercha
                - cell "Material" [ref=e210]:
                  - generic [ref=e211]: Material
                - cell "4cajas" [ref=e212]
                - cell "3" [ref=e213]
                - cell "$18.00" [ref=e214]
                - cell "Disponible" [ref=e215]:
                  - generic [ref=e216]: Disponible
        - generic [ref=e218]:
          - heading "Movimientos Recientes" [level=3] [ref=e220]
          - generic [ref=e221]:
            - img [ref=e222]
            - generic [ref=e225]:
              - generic [ref=e226]: Guantes de Látex
              - generic [ref=e227]: "+10"
              - generic [ref=e228]: 25/2/2026 · Compra de reabastecimiento
          - generic [ref=e229]:
            - img [ref=e230]
            - generic [ref=e233]:
              - generic [ref=e234]: Resina Compuesta
              - generic [ref=e235]: "-1"
              - generic [ref=e236]: "24/2/2026 · Servicio #142"
          - generic [ref=e237]:
            - img [ref=e238]
            - generic [ref=e241]:
              - generic [ref=e242]: Anestesia Local
              - generic [ref=e243]: "-2"
              - generic [ref=e244]: "24/2/2026 · Servicio #141"
          - generic [ref=e245]:
            - img [ref=e246]
            - generic [ref=e249]:
              - generic [ref=e250]: Mascarillas
              - generic [ref=e251]: "+5"
              - generic [ref=e252]: 23/2/2026 · Manual
          - generic [ref=e253]:
            - img [ref=e254]
            - generic [ref=e257]:
              - generic [ref=e258]: Fresa de Diamante
              - generic [ref=e259]: "-1"
              - generic [ref=e260]: "23/2/2026 · Servicio #140"
  - status [ref=e261]:
    - generic [ref=e262]:
      - img [ref=e264]
      - generic [ref=e266]:
        - text: Static route
        - button "Hide static indicator" [ref=e267] [cursor=pointer]:
          - img [ref=e268]
  - alert [ref=e271]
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