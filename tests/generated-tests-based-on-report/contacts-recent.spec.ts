import { expect, test } from '@playwright/test';

const dashboardUrl = 'https://playground.bondaracademy.com/pages/iot-dashboard';

test('switches between Contacts and Recent entries', async ({ page }) => {
  test.setTimeout(20_000);
  await page.goto(dashboardUrl);

  const widget = page.getByText('ContactsRecentNick');
  await page.getByRole('link', { name: 'Recent' }).click();
  await expect(widget).toContainText('9:12 PM');
  await expect(widget).toContainText('Alan Thompson');

  await page.getByRole('link', { name: 'Contacts' }).click();
  await expect(widget).toContainText('Nick Jones');
  await expect(page.getByText('9:12 PM', { exact: true })).toBeHidden();
});