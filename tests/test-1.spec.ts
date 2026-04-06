import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://recurring.admin.dev.trafft.com/login');
  await page.locator('div').nth(3).click();
  await page.getByRole('textbox', { name: 'Enter email' }).click();
  await page.getByRole('textbox', { name: 'Enter email' }).fill('milos.jasovic@tmsproducts.io');
  await page.getByRole('button', { name: 'Continue with Email' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('aaaaaaaa');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Calendar').nth(1)).toBeVisible();
});