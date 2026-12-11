import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('changes the dashboard theme and restores Light', async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto(dashboardUrl);

  await page.getByRole('button', { name: 'Light', exact: true }).click();
  await page.locator('nb-option').filter({ hasText: 'Dark' }).click();
  await expect(page.getByRole('button', { name: 'Dark', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Dark', exact: true }).click();
  await page.locator('nb-option').filter({ hasText: 'Light' }).click();
  await expect(page.getByRole('button', { name: 'Light', exact: true })).toBeVisible();
});