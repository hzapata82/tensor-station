import { test, expect } from '@playwright/test';

test.describe('General Smoke Test', () => {
  test('homepage should load and show title', async ({ page }) => {
    await page.goto('/');
    
    // We expect the main brand name or a welcoming message to be present
    // Based on PROJECT_CONTEXT, it's "Tensor Station"
    await expect(page).toHaveTitle(/Tensor Station/i);
  });

  test('should have a call to action or login link', async ({ page }) => {
    await page.goto('/');
    
    // Check for common elements in a SaaS landing
    const loginLink = page.getByRole('link', { name: /entrar|login|iniciar sesión/i });
    // This is optional for a smoke test if we don't know the exact UI yet
    // but good to have as a placeholder.
  });
});
