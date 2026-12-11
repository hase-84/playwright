import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('collapses the camera grid to one tile and restores all four', async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto(dashboardUrl);

  const cameras = page.getByText('Security Cameras Camera #');
  const layoutButtons = cameras.getByRole('button');
  await expect(cameras).toContainText('Camera #1');
  await expect(cameras).toContainText('Camera #4');
  await expect(layoutButtons).toHaveCount(2);

  await layoutButtons.nth(0).click();
  await expect(cameras).toContainText('Camera #1');
  await expect(cameras).not.toContainText('Camera #2');

  await layoutButtons.nth(1).click();
  for (const camera of ['Camera #1', 'Camera #2', 'Camera #3', 'Camera #4']) {
    await expect(cameras).toContainText(camera);
  }
});