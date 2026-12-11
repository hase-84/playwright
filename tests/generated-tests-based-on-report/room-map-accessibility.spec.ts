import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('exposes room-map regions as named keyboard-accessible controls', async ({ page }) => {
  test.setTimeout(20_000);
  test.fail(true, 'The manual report found the clickable SVG room regions have no role, tabindex, or accessible label.');
  await page.goto(dashboardUrl);

  for (const [id, name] of [['0', 'Kitchen'], ['1', 'Bedroom'], ['3', 'Hallway'], ['2', 'Living Room']]) {
    const region = page.locator(`#${id}`);
    await expect(region).toHaveAttribute('role', 'button');
    await expect(region).toHaveAttribute('tabindex', '0');
    await expect(region).toHaveAttribute('aria-label', name);
  }
});