import { expect, test } from '@playwright/test';

test('changes the dashboard theme', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');

  await page.getByRole('button', { name: 'Light', exact: true }).click();
  const themeOptions = page.locator('nb-option');
  for (const theme of ['Light', 'Dark', 'Cosmic', 'Corporate']) {
    await expect(themeOptions.filter({ hasText: theme })).toBeVisible();
  }

  await themeOptions.filter({ hasText: 'Dark' }).click();

  await expect(page.getByRole('button', { name: 'Dark', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'IoT Dashboard' })).toBeVisible();
  await expect(page).toHaveURL('https://playground.bondaracademy.com/pages/iot-dashboard');
});
