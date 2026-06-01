import { test, expect } from '@playwright/test';

test('check page title', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com');
  await expect(page).toHaveTitle('The Internet');
});

test('login test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('.flash.success')).toBeVisible();
});

test('checkbox test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');

  // Check checkbox 1
  const checkbox1 = page.locator('input[type="checkbox"]').first();
  const checkbox2 = page.locator('input[type="checkbox"]').last();

  // Check if checkbox2 is already checked
  await expect(checkbox2).toBeChecked();

  // Click checkbox1 to check it
  await checkbox1.click();

  // Now verify checkbox1 is checked
  await expect(checkbox1).toBeChecked();
});

test('assertions practice', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  // 1. Check page title
  await expect(page).toHaveTitle('The Internet');

  // 2. Check URL
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');

  // 3. Check element is visible
  await expect(page.locator('#username')).toBeVisible();

  // 4. Check element is enabled (can be typed in)
  await expect(page.locator('#username')).toBeEnabled();

  // 5. Check button text
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('after login assertions', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();

  // Check URL changed after login
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');

  // Check success message is visible
  await expect(page.locator('.flash.success')).toBeVisible();

  // Check login button is gone
  await expect(page.getByRole('button', { name: 'Login' })).not.toBeVisible();
});