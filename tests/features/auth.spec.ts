import { expect, test } from '@playwright/test';

test('enables Login after valid-shaped credentials are entered', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/auth/login');

  const login = page.getByRole('button', { name: 'LOG IN' });
  await expect(login).toBeDisabled();
  await page.getByPlaceholder('Email address').fill('qa@example.com');
  await page.locator('input[placeholder="Password"]').fill('SmokePassword123');
  await expect(login).toBeEnabled();
  await expect(page.getByRole('link', { name: 'Forgot Password?' })).toHaveAttribute('href', '/auth/request-password');
});

test('enables Register after the required fields and terms are completed', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/auth/register');

  const register = page.getByRole('button', { name: 'REGISTER' });
  await expect(register).toBeDisabled();
  await page.getByPlaceholder('Full name').fill('QA Smoke User');
  await page.getByPlaceholder('Email address').fill('qa-register@example.com');
  await page.locator('input[placeholder="Password"]').fill('SmokePassword123');
  await page.getByPlaceholder('Confirm Password').fill('SmokePassword123');
  await page.getByLabel('Agree to Terms & Conditions').check({ force: true });

  await expect(register).toBeEnabled();
});

test('enables Request Password for a valid email address', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/auth/request-password');

  const requestPassword = page.getByRole('button', { name: 'REQUEST PASSWORD' });
  await expect(requestPassword).toBeDisabled();
  await page.getByPlaceholder('Email address').fill('qa@example.com');
  await expect(requestPassword).toBeEnabled();
});

test('enables Reset Password when matching new passwords are entered', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/auth/reset-password');

  const changePassword = page.getByRole('button', { name: 'CHANGE PASSWORD' });
  await expect(changePassword).toBeDisabled();
  await page.getByPlaceholder('New Password').fill('SmokePassword123');
  await page.getByPlaceholder('Confirm Password').fill('SmokePassword123');
  await expect(changePassword).toBeEnabled();
});
