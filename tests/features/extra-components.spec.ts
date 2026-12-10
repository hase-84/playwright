import { expect, test } from '@playwright/test';

test('supports date, range, and custom-value calendars', async ({ page }) => {
  test.setTimeout(10000);
  await page.goto('https://playground.bondaracademy.com/pages/extra-components/calendar');

  const calendars = page.locator('nb-calendar');
  await expect(calendars).toHaveCount(2);
  await expect(page.locator('nb-calendar-range')).toHaveCount(1);

  const standardCalendar = calendars.nth(0);
  await standardCalendar.locator('nb-calendar-day-cell.today').click();
  await expect(standardCalendar.locator('nb-calendar-day-cell.selected')).toBeVisible();

  const rangeCalendar = page.locator('nb-calendar-range');
  await rangeCalendar.locator('nb-calendar-range-day-cell').filter({ hasText: '10' }).click();
  await rangeCalendar.locator('nb-calendar-range-day-cell').filter({ hasText: '15' }).click();
  await expect(page.getByText(/Selected range:/)).toBeVisible();

  const customCalendar = calendars.nth(1);
  await customCalendar.locator('ngx-day-cell:not(.bounding-month)').first().click();
  await expect(customCalendar.locator('ngx-day-cell.selected')).toBeVisible();
});

test('adds, moves, and removes a Drag & Drop item', async ({ page }) => {
  test.setTimeout(10000);
  await page.goto('https://playground.bondaracademy.com/pages/extra-components/drag-drop');

  await page.getByPlaceholder('add an item...').fill('Smoke test task');
  await page.getByRole('button', { name: 'Add', exact: true }).click();

  const todoItem = page.locator('#todo-list .example-box').filter({ hasText: 'Smoke test task' });
  await expect(todoItem).toBeVisible();
  await todoItem.dragTo(page.locator('#drop-list'));

  const doneItem = page.locator('#drop-list .example-box').filter({ hasText: 'Smoke test task' });
  await expect(doneItem).toBeVisible();
  await doneItem.getByRole('button').filter({ hasText: 'delete' }).click();
  await expect(doneItem).toHaveCount(0);
});

test('downloads a PDF from the PDF Download page', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/extra-components/pdf-download');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /download pdf/i }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
});
