import { expect, test } from '@playwright/test';

test('navigates between Forms pages from the FEATURES menu', async ({ page }) => {
  test.setTimeout(15000);

  await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');
  await expect(page.getByRole('link', { name: 'Forms', exact: true })).toBeVisible();

  await page.getByRole('link', { name: 'Forms', exact: true }).click();
  await page.getByRole('link', { name: 'Form Layouts' }).click();
  await expect(page).toHaveURL('https://playground.bondaracademy.com/pages/forms/layouts');

  for (const section of [
    'Inline form',
    'Using the Grid',
    'Form without labels',
    'Basic form',
    'Block form',
    'Horizontal form',
  ]) {
    await expect(page.getByText(section, { exact: true })).toBeVisible();
  }

  await page.getByRole('link', { name: 'Datepicker' }).click();
  await expect(page).toHaveURL('https://playground.bondaracademy.com/pages/forms/datepicker');

  for (const section of [
    'Common Datepicker',
    'Datepicker With Range',
    'Datepicker With Disabled Min Max Values',
  ]) {
    await expect(page.getByText(section, { exact: true })).toBeVisible();
  }
});
