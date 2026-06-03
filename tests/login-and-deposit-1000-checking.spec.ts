import { test, expect } from '@playwright/test';

// Environment variables injected by Harness at runtime — never hardcode these.
// Required: BASE_URL, APP_USERNAME, APP_PASSWORD

test('Login and deposit 1000 into checking account', async ({ page }) => {

  // Step 1 — Navigate to the login page
  await page.goto(process.env.BASE_URL!);

  // Step 2 — Fill in the username field
  await page.getByRole('textbox', { name: 'Enter User Name' }).fill(process.env.APP_USERNAME!);

  // Step 3 — Fill in the password field
  await page.getByRole('textbox', { name: 'Enter Password' }).fill(process.env.APP_PASSWORD!);

  // Step 4 — Click the Sign In button
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Step 5 — Verify the dashboard loads
  await expect(page).toHaveURL(/\/bank\/home/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // Step 6 — Click the Deposit link in the sidebar
  await page.getByRole('link', { name: 'Deposit' }).click();

  // Step 7 — Verify the Deposit page loads
  await expect(page).toHaveURL(/\/bank\/account\/deposit/);
  await expect(page.getByRole('heading', { name: 'Deposit' })).toBeVisible();

  // Step 8 — Select the checking account from the dropdown
  await page.locator('#selectedAccount').selectOption('Income (Standard Checking)');

  // Step 9 — Enter the deposit amount of 1000
  await page.locator('#amount').fill('1000');

  // Step 10 — Click the Submit button
  await page.getByRole('button', { name: 'Submit' }).click();

  // Step 11 — Verify navigation to the checking account view
  await expect(page).toHaveURL(/\/bank\/account\/checking-view/);
  await expect(page.getByRole('heading', { name: 'View Checking Accounts' })).toBeVisible();

  // Step 12 — Verify the deposit transaction of $1000.00 appears in the table
  await expect(page.getByRole('gridcell', { name: '$1000.00' }).first()).toBeVisible();
});
