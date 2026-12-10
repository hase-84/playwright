import { expect, test } from '@playwright/test';

test('renders all Echarts chart sections', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/charts/echarts');

  for (const chart of ['Pie', 'Bar', 'Line', 'Multiple x-axis', 'Area Stack', 'Bar Animation', 'Radar']) {
    await expect(page.getByText(chart, { exact: true })).toBeVisible();
  }

  await expect(page.locator('canvas')).toHaveCount(7);
});
