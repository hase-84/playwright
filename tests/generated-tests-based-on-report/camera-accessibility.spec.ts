import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('gives both Security Cameras header buttons accessible names', async ({ page }) => {
  test.setTimeout(20_000);
  test.fail(true, 'The manual report found both camera header icon buttons unnamed.');
  await page.goto(dashboardUrl);

  const cameras = page.getByText('Security Cameras Camera #');
  const headerButtons = cameras.getByRole('button');
  await expect(headerButtons).toHaveCount(2);
  for (const button of await headerButtons.all()) {
    await expect(button).toHaveAccessibleName(/camera|grid|view|layout/i, { timeout: 1000 });
  }
});