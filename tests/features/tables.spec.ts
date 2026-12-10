import { expect, test } from '@playwright/test';

test('filters and paginates the Smart Table', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/tables/smart-table');

  const table = page.getByRole('table');
  await page.getByPlaceholder('First Name').fill('Mark');
  await expect(table.getByRole('row').filter({ hasText: 'Mark' })).toHaveCount(1);
  await expect(table.getByText('Mark', { exact: true })).toBeVisible();
  await expect(table.getByText('Jacob', { exact: true })).toHaveCount(0);

  await page.getByPlaceholder('First Name').fill('');
  await page.getByRole('link', { name: '2', exact: true }).click();
  await expect(table.locator('tbody tr').first().locator('td').nth(1)).toHaveText('11');
});

test('adds, edits, and deletes a Smart Table row', async ({ page, browserName }) => {
  test.setTimeout(15000);
  test.skip(
    browserName === 'firefox',
    'The public page renders its inline add row with zero height in Firefox, so the Create action cannot be clicked.'
  );
  await page.goto('https://playground.bondaracademy.com/pages/tables/smart-table');
  await page.locator('a.ng2-smart-action-add-add').click();

  const addRow = page.locator('tr').filter({ has: page.getByPlaceholder('ID') }).last();
  const addInputs = page.locator('table input');
  await addInputs.nth(6).fill('101');
  await addInputs.nth(7).fill('QA Person');
  await addInputs.nth(8).fill('Smoke');
  await addInputs.nth(9).fill('@qa');
  await addInputs.nth(10).fill('qa@example.com');
  await addInputs.nth(11).fill('31');
  await page.locator('a.ng2-smart-action-add-create').click();

  const row = page.getByRole('row').filter({ has: page.getByText('101', { exact: true }) });
  await expect(row).toBeVisible();
  await row.locator('a.ng2-smart-action-edit-edit').click();
  const editingRow = page.locator('tr').filter({ has: page.getByPlaceholder('First Name') }).last();
  await editingRow.getByPlaceholder('First Name').fill('QA Updated');
  await editingRow.locator('a.ng2-smart-action-edit-save').click();
  const updatedRow = page.getByRole('row').filter({ hasText: 'QA Updated' });
  await expect(updatedRow).toContainText('QA Updated');

  page.once('dialog', dialog => dialog.accept());
  await updatedRow.locator('a.ng2-smart-action-delete-delete').click();
  await expect(page.getByRole('row').filter({ hasText: 'QA Updated' })).toHaveCount(0);
});

test('expands and searches Tree Grid folders', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/tables/tree-grid');

  await page.getByRole('row', { name: /Projects/ }).getByRole('button', { name: 'expand' }).click();
  await expect(page.getByText('project-1.doc', { exact: true })).toBeVisible();

  await page.getByLabel('Search:').fill('Reports');
  await expect(page.getByText('Reports', { exact: true })).toBeVisible();
  await expect(page.getByText('Projects', { exact: true })).toBeHidden();
});
