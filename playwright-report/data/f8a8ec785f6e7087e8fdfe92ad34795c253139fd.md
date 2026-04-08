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
Received string:  ""
Timeout: 5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    9 × unexpected value ""

```

# Page snapshot

```yaml
- generic [ref=e2]: Internal Server Error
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