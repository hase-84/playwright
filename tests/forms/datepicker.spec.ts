import { expect, test } from '@playwright/test';

const datepickerUrl = 'https://playground.bondaracademy.com/pages/forms/datepicker';

test.beforeEach(async ({ page }) => {
  await page.goto(datepickerUrl);
});

test('selects a date in Common Datepicker', async ({ page }) => {
  const picker = page.getByPlaceholder('Form Picker');

  await picker.click();
  await page.locator('nb-calendar-day-cell.today').click();

  await expect(picker).toHaveValue(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
  await expect(page.locator('nb-calendar-day-cell')).toHaveCount(0);
});

test('selects a date range', async ({ page }) => {
  const picker = page.getByPlaceholder('Range Picker');
  const days = page.locator('nb-calendar-range-day-cell');

  await picker.click();
  await days.filter({ hasText: '10' }).click();
  await days.filter({ hasText: '15' }).click();

  await expect(picker).toHaveValue(
    /^[A-Z][a-z]{2} \d{1,2}, \d{4} - [A-Z][a-z]{2} \d{1,2}, \d{4}$/,
  );
  await expect(page.locator('nb-calendar-range-day-cell')).toHaveCount(0);
});

test('enforces disabled minimum and maximum dates', async ({ page }) => {
  const picker = page.getByPlaceholder('Min Max Picker');

  await picker.click();

  const disabledDates = page.locator('nb-calendar-day-cell.disabled');
  const today = page.locator('nb-calendar-day-cell.today');
  await expect(disabledDates.first()).toBeVisible();
  await expect(today).toBeVisible();
  await expect(today).not.toHaveClass(/disabled/);
  await today.click();

  await expect(picker).toHaveValue(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
  await expect(page.locator('nb-calendar-day-cell')).toHaveCount(0);
});
