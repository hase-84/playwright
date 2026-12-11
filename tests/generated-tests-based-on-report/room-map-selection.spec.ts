import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('selects each room on the room map', async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto(dashboardUrl);

  const rooms = [
    { id: '0', name: 'Kitchen' },
    { id: '1', name: 'Bedroom' },
    { id: '3', name: 'Hallway' },
    { id: '2', name: 'Living Room' },
  ];

  for (const room of rooms) {
    const region = page.locator(`[id="${room.id}"]`);
    await region.locator('.room-bg').click();
    await expect(region).toHaveClass(/selected-room/);
    await expect(page.locator('.selected-room')).toHaveCount(1);
    await expect(page.getByText(room.name, { exact: true })).toBeVisible();
  }
});