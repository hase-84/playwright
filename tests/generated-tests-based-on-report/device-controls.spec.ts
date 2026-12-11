import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('toggles each device and restores it to ON', async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto(dashboardUrl);

  for (const device of ['Light', 'Roller Shades', 'Wireless Audio', 'Coffee Maker']) {
    const onCard = page.locator('nb-card').filter({ hasText: `${device}ON` });
    await expect(onCard).toHaveCount(1);
    await onCard.click();

    const offCard = page.locator('nb-card').filter({ hasText: `${device}OFF` });
    await expect(offCard).toHaveCount(1);
    await offCard.click();
    await expect(page.locator('nb-card').filter({ hasText: `${device}ON` })).toHaveCount(1);
  }
});