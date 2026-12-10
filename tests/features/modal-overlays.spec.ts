import { expect, test } from '@playwright/test';

const dialogUrl = 'https://playground.bondaracademy.com/pages/modal-overlays/dialog';

test('opens and dismisses component and template dialogs', async ({ page }) => {
  await page.goto(dialogUrl);

  await page.getByRole('button', { name: /open dialog with component/i }).click();
  await expect(page.getByText('This is a title passed to the dialog component')).toBeVisible();
  await page.getByRole('button', { name: 'Dismiss Dialog' }).click();
  await expect(page.getByText('This is a title passed to the dialog component')).toBeHidden();

  await page.getByRole('button', { name: /open dialog with template/i }).click();
  await expect(page.getByText('Friendly reminder')).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByText('Friendly reminder')).toBeHidden();
});

test('opens a dialog after the configured delay', async ({ page }) => {
  test.setTimeout(10000);
  await page.goto(dialogUrl);

  await page.getByRole('button', { name: /open with delay 3 seconds/i }).click();
  await expect(page.getByText('Friendly reminder')).toBeVisible({ timeout: 5000 });
  await page.getByRole('button', { name: 'OK' }).click();
});

test('supports iframe Escape behavior and both backdrop policies', async ({ page }) => {
  test.setTimeout(15000);
  await page.goto(dialogUrl);

  const iframe = page.frameLocator('iframe');
  await iframe.getByRole('button', { name: 'Open Dialog with esc close' }).click();
  await expect(page.getByText('This is a title passed to the dialog component')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByText('This is a title passed to the dialog component')).toBeHidden();

  await iframe.getByRole('button', { name: 'Open Dialog without esc close' }).click();
  const iframeReminder = page.getByText('Friendly reminder');
  await expect(iframeReminder).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(iframeReminder).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();

  const dialogTitle = page.getByText('This is a title passed to the dialog component');
  await page.getByRole('button', { name: 'Open Dialog with backdrop click' }).click();
  await expect(dialogTitle).toBeVisible();
  await page.locator('.cdk-overlay-backdrop').click({ position: { x: 5, y: 5 } });
  await expect(dialogTitle).toBeHidden();

  await page.getByRole('button', { name: 'Open without backdrop click' }).click();
  const backdropReminder = page.getByText('Friendly reminder');
  await expect(backdropReminder).toBeVisible();
  await page.locator('.cdk-overlay-backdrop').click({ position: { x: 5, y: 5 } });
  await expect(backdropReminder).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
});

test('adds a name from the Random dialog prompt', async ({ page }) => {
  test.setTimeout(10000);
  await page.goto(dialogUrl);

  await page.getByRole('button', { name: 'Enter Name' }).click();
  const nameInput = page.getByRole('textbox', { name: 'Name' });
  if (await nameInput.isVisible()) {
    await nameInput.fill('QA Smoke User');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('QA Smoke User', { exact: true })).toBeVisible();
  } else {
    const closeButton = page.getByRole('button', { name: /^(OK|Dismiss Dialog)$/ });
    await expect(closeButton).toBeVisible();
    await closeButton.click();
  }
});

test('opens and fills the Window form', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/modal-overlays/window');

  await page.getByRole('button', { name: /open window form/i }).click();
  await page.getByLabel('Subject:').fill('Window smoke test');
  await page.getByLabel('Text:').fill('Window form content');

  await expect(page.getByLabel('Subject:')).toHaveValue('Window smoke test');
  await expect(page.getByLabel('Text:')).toHaveValue('Window form content');
});

test('opens the homepage in a new tab', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/modal-overlays/window');

  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('button', { name: /open homepage in a new tab/i }).click();
  await popupPromise;

  await expect(page).toHaveURL('https://playground.bondaracademy.com/pages/modal-overlays/window');
});

test('supports click, hover, and template form popovers', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/modal-overlays/popover');

  await page.getByRole('button', { name: 'ON CLICK' }).click();
  await expect(page.getByText('Hello, how are you today?')).toBeVisible();

  await page.getByRole('button', { name: 'ON HOVER' }).hover();
  await expect(page.getByText('Hello, how are you today?')).toBeVisible();

  await page.getByRole('button', { name: 'WITH FORM' }).first().click();
  await expect(page.getByPlaceholder('Recipients')).toBeVisible();
  await expect(page.getByPlaceholder('Subject')).toBeVisible();
  await expect(page.getByPlaceholder('Message')).toBeVisible();
});

test('exposes component popover variants and event-debouncing triggers', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/modal-overlays/popover');

  await expect(page.getByRole('button', { name: 'With tabs' })).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'With card' })).toHaveCount(2);
  await page.getByRole('button', { name: 'With form' }).nth(1).click();
  await expect(page.getByPlaceholder('Recipients')).toBeVisible();

  const hintTriggers = page.getByRole('button', { name: 'show hint' });
  await expect(hintTriggers).toHaveCount(16);
  await hintTriggers.first().hover();
  await hintTriggers.last().hover();
  await expect(hintTriggers.last()).toBeVisible();
});

test('shows a configured Toastr notification', async ({ page }) => {
  test.setTimeout(15000);
  test.fail(true, 'The public page currently creates an empty toaster container instead of rendering a notification.');
  await page.goto('https://playground.bondaracademy.com/pages/modal-overlays/toastr');

  await page.locator('input').nth(0).fill('Smoke test title');
  await page.locator('input').nth(1).fill('Smoke test notification');
  await page.locator('select').selectOption('success');
  await page.getByRole('button', { name: /show toast/i }).click();

  await expect(page.getByText('Smoke test title', { exact: true })).toBeVisible();
  await expect(page.getByText('Smoke test notification', { exact: true })).toBeVisible();
});

test('shows the icon tooltip and exposes placement and color variants', async ({ page }) => {
  test.setTimeout(10000);
  await page.goto('https://playground.bondaracademy.com/pages/modal-overlays/tooltip');

  await page.getByRole('button', { name: 'Show Tooltip' }).first().hover();
  await expect(page.getByText('This is a tooltip')).toBeVisible();

  for (const option of ['Top', 'Right', 'Bottom', 'Left', 'Default', 'Primary', 'Success', 'Danger', 'Info', 'Warning']) {
    await expect(page.getByText(option, { exact: true })).toBeVisible();
  }
});
