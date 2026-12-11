import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('switches dashboard metrics and chart periods', async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto(dashboardUrl);

  await expect(page.getByText('24', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Humidity' }).click();
  await expect(page.getByText('87', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Temperature' }).click();
  await expect(page.getByText('24', { exact: true })).toBeVisible();

  const energyPeriod = page.locator('ngx-electricity').getByRole('button');
  await energyPeriod.click();
  await page.locator('nb-option').filter({ hasText: 'month' }).click();
  await expect(energyPeriod).toHaveText('month');
  await energyPeriod.click();
  await page.locator('nb-option').filter({ hasText: 'year' }).click();
  await expect(energyPeriod).toHaveText('year');
  await energyPeriod.click();
  await page.locator('nb-option').filter({ hasText: 'week' }).click();
  await expect(energyPeriod).toHaveText('week');

  const trafficPeriod = page.getByText('Traffic Consumption', { exact: true }).locator('..').getByRole('button');
  await expect(trafficPeriod).toHaveText('month');
  await trafficPeriod.click();
  await page.locator('nb-option').filter({ hasText: 'week' }).click();
  await expect(trafficPeriod).toHaveText('week');
  await trafficPeriod.click();
  await page.locator('nb-option').filter({ hasText: 'month' }).click();
  await expect(trafficPeriod).toHaveText('month');
});