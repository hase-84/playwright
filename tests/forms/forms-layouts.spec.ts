import { expect, test } from '@playwright/test';

const formsLayoutsUrl = 'https://playground.bondaracademy.com/pages/forms/layouts';

test.beforeEach(async ({ page }) => {
  await page.goto(formsLayoutsUrl);
});

test('submits the Inline form', async ({ page }) => {
  const form = page.locator('nb-card').filter({ hasText: 'Inline form' });

  await form.getByPlaceholder('Jane Doe').fill('Ada Lovelace');
  await form.getByPlaceholder('Email').fill('ada@example.com');
  await form.getByLabel('Remember me').check({ force: true });
  await form.getByRole('button', { name: 'Submit' }).click();

  await expect(form.getByPlaceholder('Jane Doe')).toHaveValue('Ada Lovelace');
  await expect(form.getByPlaceholder('Email')).toHaveValue('ada@example.com');
  await expect(form.getByLabel('Remember me')).toBeChecked();
});

test('submits the Using the Grid form', async ({ page }) => {
  const form = page.locator('nb-card').filter({ hasText: 'Using the Grid' });

  await form.getByPlaceholder('Email').fill('grid@example.com');
  await form.getByPlaceholder('Password').fill('GridPassword123');
  await form.getByLabel('Option 2').check({ force: true });
  await expect(form.getByLabel('Disabled Option')).toBeDisabled();
  await form.getByRole('button', { name: /sign in/i }).click();

  await expect(form.getByPlaceholder('Email')).toHaveValue('grid@example.com');
  await expect(form.getByPlaceholder('Password')).toHaveValue('GridPassword123');
  await expect(form.getByLabel('Option 2')).toBeChecked();
});

test('submits Form without labels', async ({ page }) => {
  const form = page.locator('nb-card').filter({ hasText: 'Form without labels' });

  await form.getByPlaceholder('Recipients').fill('team@example.com');
  await form.getByPlaceholder('Subject').fill('Status update');
  await form.getByPlaceholder('Message').fill('The form submission is ready.');
  await form.getByRole('button', { name: 'Send' }).click();

  await expect(form.getByPlaceholder('Recipients')).toHaveValue('team@example.com');
  await expect(form.getByPlaceholder('Subject')).toHaveValue('Status update');
  await expect(form.getByPlaceholder('Message')).toHaveValue('The form submission is ready.');
});

test('submits the Basic form', async ({ page }) => {
  const form = page.locator('nb-card').filter({ hasText: 'Basic form' });

  await form.getByPlaceholder('Email').fill('basic@example.com');
  await form.getByPlaceholder('Password').fill('BasicPassword123');
  await form.getByLabel('Check me out').check({ force: true });
  await form.getByRole('button', { name: 'Submit' }).click();

  await expect(form.getByPlaceholder('Email')).toHaveValue('basic@example.com');
  await expect(form.getByPlaceholder('Password')).toHaveValue('BasicPassword123');
  await expect(form.getByLabel('Check me out')).toBeChecked();
});

test('submits the Block form', async ({ page }) => {
  const form = page.locator('nb-card').filter({ hasText: 'Block form' });

  await form.getByPlaceholder('First Name').fill('Grace');
  await form.getByPlaceholder('Last Name').fill('Hopper');
  await form.getByPlaceholder('Email').fill('grace@example.com');
  await form.getByPlaceholder('Website').fill('https://example.com');
  await form.getByRole('button', { name: 'Submit' }).click();

  await expect(form.getByPlaceholder('First Name')).toHaveValue('Grace');
  await expect(form.getByPlaceholder('Last Name')).toHaveValue('Hopper');
  await expect(form.getByPlaceholder('Email')).toHaveValue('grace@example.com');
  await expect(form.getByPlaceholder('Website')).toHaveValue('https://example.com');
});

test('submits the Horizontal form', async ({ page }) => {
  const form = page.locator('nb-card').filter({ hasText: 'Horizontal form' });

  await form.getByPlaceholder('Email').fill('horizontal@example.com');
  await form.getByPlaceholder('Password').fill('HorizontalPassword123');
  await form.getByLabel('Remember me').check({ force: true });
  await form.getByRole('button', { name: /sign in/i }).click();

  await expect(form.getByPlaceholder('Email')).toHaveValue('horizontal@example.com');
  await expect(form.getByPlaceholder('Password')).toHaveValue('HorizontalPassword123');
  await expect(form.getByLabel('Remember me')).toBeChecked();
});
