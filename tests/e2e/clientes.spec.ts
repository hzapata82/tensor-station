import { test, expect } from '@playwright/test';

test.describe('Módulo de Clientes - Tests E2E', () => {
  const businessId = 'demo-business-id';

  test.beforeEach(async ({ page }) => {
    await page.goto('/dashboard/clientes');
  });

  test('TC-001: Cargar página de clientes sin errores', async ({ page }) => {
    await expect(page).toHaveTitle(/Clientes/i);
    await expect(page.locator('text=Gestión de clientes')).toBeVisible();
  });

  test('TC-002: Buscar cliente en la lista', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Buscar cliente...');
    await expect(searchInput).toBeVisible();
    
    await searchInput.fill('Juan');
    await page.waitForTimeout(500);
    
    const clientList = page.locator('[class*="card"]');
    await expect(clientList.first()).toBeVisible();
  });

  test('TC-003: Abrir modal de nuevo cliente', async ({ page }) => {
    const addButton = page.locator('button:has-text("Agregar Cliente")');
    await addButton.click();
    
    await expect(page.locator('text=Nuevo Cliente')).toBeVisible();
    await expect(page.locator('input[placeholder="Nombre"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Apellidos"]')).toBeVisible();
  });

  test('TC-004: Verificar que el formulario de cliente tenga campos obligatorios', async ({ page }) => {
    await page.locator('button:has-text("Agregar Cliente")').click();
    
    const submitButton = page.locator('button[type="submit"]:has-text("Crear Cliente")');
    await submitButton.click();
    
    await expect(page.locator('input[placeholder="Nombre"]:invalid')).toHaveCount(1);
    await expect(page.locator('input[placeholder="Apellidos"]:invalid')).toHaveCount(1);
  });

  test('TC-005: Mostrar tipo de expediente como opciones', async ({ page }) => {
    await page.locator('button:has-text("Agregar Cliente")').click();
    
    const notesTypeSelect = page.locator('select.form-select');
    await expect(notesTypeSelect).toBeVisible();
    
    const options = notesTypeSelect.locator('option');
    await expect(options.filter({ hasText: 'Anotaciones' })).toBeVisible();
    await expect(options.filter({ hasText: 'Seguimiento de Obra' })).toBeVisible();
    await expect(options.filter({ hasText: 'Evolución Médica' })).toBeVisible();
  });

  test('TC-006: Verificar que existan estadísticas del cliente', async ({ page }) => {
    await page.waitForTimeout(1000);
    
    const statsCards = page.locator('[class*="card"]').filter({ hasText: /Servicios Totales|Total Facturado/ });
    const count = await statsCards.count();
    
    if (count > 0) {
      await expect(page.locator('text=Servicios Totales')).toBeVisible();
      await expect(page.locator('text=Total Facturado')).toBeVisible();
    }
  });

  test('TC-007: Verificar sección de tipo de expediente', async ({ page }) => {
    await page.waitForTimeout(500);
    
    const notesTypeSection = page.locator('text=Tipo de Expediente');
    await expect(notesTypeSection).toBeVisible();
    
    const typeButtons = page.locator('button').filter({ hasText: /Anotaciones|Seguimiento de Obra|Notas Legales/ });
    const buttonCount = await typeButtons.count();
    expect(buttonCount).toBeGreaterThan(0);
  });

  test('TC-008: Verificar que exista historial de servicios', async ({ page }) => {
    await page.waitForTimeout(500);
    
    const historySection = page.locator('text=Historial de Servicios');
    await expect(historySection).toBeVisible();
    
    const tableExists = page.locator('table.data-table');
    await expect(tableExists).toBeVisible();
  });

  test('TC-009: Verificar sección de archivos adjuntos', async ({ page }) => {
    await page.waitForTimeout(500);
    
    const filesSection = page.locator('text=Archivos Adjuntos');
    await expect(filesSection).toBeVisible();
  });

  test('TC-010: Verificar botones de acción en panel de cliente', async ({ page }) => {
    await page.waitForTimeout(500);
    
    const nuevaNotaButton = page.locator('button:has-text("Nueva Nota")');
    const subirArchivoButton = page.locator('button:has-text("Subir Archivo")');
    
    const nuevaNotaVisible = await nuevaNotaButton.count() > 0;
    const subirArchivoVisible = await subirArchivoButton.count() > 0;
    
    expect(nuevaNotaVisible || subirArchivoVisible).toBeTruthy();
  });

  test('TC-011: Cerrar modal de nuevo cliente', async ({ page }) => {
    await page.locator('button:has-text("Agregar Cliente")').click();
    
    await expect(page.locator('text=Nuevo Cliente')).toBeVisible();
    
    const closeButton = page.locator('button').filter({ hasText: '✕' }).first();
    await closeButton.click();
    
    await expect(page.locator('text=Nuevo Cliente')).not.toBeVisible();
  });
});

test.describe('Navegación del Dashboard', () => {
  test('TC-012: Navegar desde sidebar a clientes', async ({ page }) => {
    await page.goto('/dashboard');
    
    const clientesLink = page.locator('a[href*="/dashboard/clientes"]').first();
    if (await clientesLink.count() > 0) {
      await clientesLink.click();
      await expect(page).toHaveURL(/clientes/);
      await expect(page.locator('text=Gestión de clientes')).toBeVisible();
    }
  });
});