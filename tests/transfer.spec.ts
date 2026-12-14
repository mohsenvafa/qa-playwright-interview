import { test, expect } from '@playwright/test';

test('dashboard loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});

test.skip('customer transfers funds', async ({ page }) => {
  // Start at the dashboard. Remove .skip when ready.
});
