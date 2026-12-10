import { expect, test } from '@playwright/test';

test('renders the IoT dashboard overview', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');

  await expect(page).toHaveURL('https://playground.bondaracademy.com/pages/iot-dashboard');
  await expect(page).toHaveTitle('ui-playground-bondaracademy');
  await expect(page.getByRole('link', { name: 'IoT Dashboard' })).toBeVisible();

  await expect(page.getByText('Room Management', { exact: true })).toBeVisible();
  for (const room of ['Kitchen', 'Bedroom', 'Hallway', 'Living Room']) {
    await expect(page.getByText(room, { exact: true })).toBeVisible();
  }

  for (const device of ['Roller Shades', 'Wireless Audio', 'Coffee Maker']) {
    const deviceDetails = page.getByText(device, { exact: true }).locator('..');
    await expect(deviceDetails.getByText('ON', { exact: true })).toBeVisible();
  }

  for (const section of [
    'Solar Energy Consumption',
    'Traffic Consumption',
    'Security Cameras',
  ]) {
    await expect(page.getByText(section, { exact: true })).toBeVisible();
  }
  await expect(page.getByRole('link', { name: 'Temperature' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Humidity' })).toBeVisible();
});
