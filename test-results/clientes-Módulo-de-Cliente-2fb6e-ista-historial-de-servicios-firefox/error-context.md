# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientes.spec.ts >> Módulo de Clientes - Tests E2E >> TC-008: Verificar que exista historial de servicios
- Location: tests/e2e/clientes.spec.ts:80:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=Historial de Servicios')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=Historial de Servicios')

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
          - heading "Clientes" [level=2] [ref=e75]
          - paragraph [ref=e76]: Gestión de clientes y expedientes
        - generic [ref=e77]:
          - generic [ref=e78]:
            - img [ref=e79]
            - textbox "Buscar..." [ref=e82]
          - button [ref=e83] [cursor=pointer]:
            - img [ref=e84]
          - generic [ref=e88] [cursor=pointer]: JZ
      - generic [ref=e91]:
        - generic [ref=e92]:
          - generic [ref=e93]:
            - img [ref=e94]
            - textbox "Buscar cliente..." [ref=e97]
          - button [ref=e98] [cursor=pointer]:
            - img [ref=e99]
        - generic [ref=e103]:
          - paragraph [ref=e104]: No hay clientes
          - button "Agregar Cliente" [ref=e105] [cursor=pointer]:
            - img [ref=e106]
            - text: Agregar Cliente
  - status [ref=e109]:
    - generic [ref=e110]:
      - img [ref=e112]
      - generic [ref=e114]:
        - text: Static route
        - button "Hide static indicator" [ref=e115] [cursor=pointer]:
          - img [ref=e116]
  - alert [ref=e119]
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test.describe('Módulo de Clientes - Tests E2E', () => {
  4   |   const businessId = 'demo-business-id';
  5   | 
  6   |   test.beforeEach(async ({ page }) => {
  7   |     await page.goto('/dashboard/clientes');
  8   |   });
  9   | 
  10  |   test('TC-001: Cargar página de clientes sin errores', async ({ page }) => {
  11  |     await expect(page).toHaveTitle(/Clientes/i);
  12  |     await expect(page.locator('text=Gestión de clientes')).toBeVisible();
  13  |   });
  14  | 
  15  |   test('TC-002: Buscar cliente en la lista', async ({ page }) => {
  16  |     const searchInput = page.getByPlaceholder('Buscar cliente...');
  17  |     await expect(searchInput).toBeVisible();
  18  |     
  19  |     await searchInput.fill('Juan');
  20  |     await page.waitForTimeout(500);
  21  |     
  22  |     const clientList = page.locator('[class*="card"]');
  23  |     await expect(clientList.first()).toBeVisible();
  24  |   });
  25  | 
  26  |   test('TC-003: Abrir modal de nuevo cliente', async ({ page }) => {
  27  |     const addButton = page.locator('button:has-text("Agregar Cliente")');
  28  |     await addButton.click();
  29  |     
  30  |     await expect(page.locator('text=Nuevo Cliente')).toBeVisible();
  31  |     await expect(page.locator('input[placeholder="Nombre"]')).toBeVisible();
  32  |     await expect(page.locator('input[placeholder="Apellidos"]')).toBeVisible();
  33  |   });
  34  | 
  35  |   test('TC-004: Verificar que el formulario de cliente tenga campos obligatorios', async ({ page }) => {
  36  |     await page.locator('button:has-text("Agregar Cliente")').click();
  37  |     
  38  |     const submitButton = page.locator('button[type="submit"]:has-text("Crear Cliente")');
  39  |     await submitButton.click();
  40  |     
  41  |     await expect(page.locator('input[placeholder="Nombre"]:invalid')).toHaveCount(1);
  42  |     await expect(page.locator('input[placeholder="Apellidos"]:invalid')).toHaveCount(1);
  43  |   });
  44  | 
  45  |   test('TC-005: Mostrar tipo de expediente como opciones', async ({ page }) => {
  46  |     await page.locator('button:has-text("Agregar Cliente")').click();
  47  |     
  48  |     const notesTypeSelect = page.locator('select.form-select');
  49  |     await expect(notesTypeSelect).toBeVisible();
  50  |     
  51  |     const options = notesTypeSelect.locator('option');
  52  |     await expect(options.filter({ hasText: 'Anotaciones' })).toBeVisible();
  53  |     await expect(options.filter({ hasText: 'Seguimiento de Obra' })).toBeVisible();
  54  |     await expect(options.filter({ hasText: 'Evolución Médica' })).toBeVisible();
  55  |   });
  56  | 
  57  |   test('TC-006: Verificar que existan estadísticas del cliente', async ({ page }) => {
  58  |     await page.waitForTimeout(1000);
  59  |     
  60  |     const statsCards = page.locator('[class*="card"]').filter({ hasText: /Servicios Totales|Total Facturado/ });
  61  |     const count = await statsCards.count();
  62  |     
  63  |     if (count > 0) {
  64  |       await expect(page.locator('text=Servicios Totales')).toBeVisible();
  65  |       await expect(page.locator('text=Total Facturado')).toBeVisible();
  66  |     }
  67  |   });
  68  | 
  69  |   test('TC-007: Verificar sección de tipo de expediente', async ({ page }) => {
  70  |     await page.waitForTimeout(500);
  71  |     
  72  |     const notesTypeSection = page.locator('text=Tipo de Expediente');
  73  |     await expect(notesTypeSection).toBeVisible();
  74  |     
  75  |     const typeButtons = page.locator('button').filter({ hasText: /Anotaciones|Seguimiento de Obra|Notas Legales/ });
  76  |     const buttonCount = await typeButtons.count();
  77  |     expect(buttonCount).toBeGreaterThan(0);
  78  |   });
  79  | 
  80  |   test('TC-008: Verificar que exista historial de servicios', async ({ page }) => {
  81  |     await page.waitForTimeout(500);
  82  |     
  83  |     const historySection = page.locator('text=Historial de Servicios');
> 84  |     await expect(historySection).toBeVisible();
      |                                  ^ Error: expect(locator).toBeVisible() failed
  85  |     
  86  |     const tableExists = page.locator('table.data-table');
  87  |     await expect(tableExists).toBeVisible();
  88  |   });
  89  | 
  90  |   test('TC-009: Verificar sección de archivos adjuntos', async ({ page }) => {
  91  |     await page.waitForTimeout(500);
  92  |     
  93  |     const filesSection = page.locator('text=Archivos Adjuntos');
  94  |     await expect(filesSection).toBeVisible();
  95  |   });
  96  | 
  97  |   test('TC-010: Verificar botones de acción en panel de cliente', async ({ page }) => {
  98  |     await page.waitForTimeout(500);
  99  |     
  100 |     const nuevaNotaButton = page.locator('button:has-text("Nueva Nota")');
  101 |     const subirArchivoButton = page.locator('button:has-text("Subir Archivo")');
  102 |     
  103 |     const nuevaNotaVisible = await nuevaNotaButton.count() > 0;
  104 |     const subirArchivoVisible = await subirArchivoButton.count() > 0;
  105 |     
  106 |     expect(nuevaNotaVisible || subirArchivoVisible).toBeTruthy();
  107 |   });
  108 | 
  109 |   test('TC-011: Cerrar modal de nuevo cliente', async ({ page }) => {
  110 |     await page.locator('button:has-text("Agregar Cliente")').click();
  111 |     
  112 |     await expect(page.locator('text=Nuevo Cliente')).toBeVisible();
  113 |     
  114 |     const closeButton = page.locator('button').filter({ hasText: '✕' }).first();
  115 |     await closeButton.click();
  116 |     
  117 |     await expect(page.locator('text=Nuevo Cliente')).not.toBeVisible();
  118 |   });
  119 | });
  120 | 
  121 | test.describe('Navegación del Dashboard', () => {
  122 |   test('TC-012: Navegar desde sidebar a clientes', async ({ page }) => {
  123 |     await page.goto('/dashboard');
  124 |     
  125 |     const clientesLink = page.locator('a[href*="/dashboard/clientes"]').first();
  126 |     if (await clientesLink.count() > 0) {
  127 |       await clientesLink.click();
  128 |       await expect(page).toHaveURL(/clientes/);
  129 |       await expect(page.locator('text=Gestión de clientes')).toBeVisible();
  130 |     }
  131 |   });
  132 | });
```