import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  await expect(loginPage.successMessage).toBeVisible();
});

test('login with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('wronguser', 'wrongpassword');
  await expect(loginPage.successMessage).not.toBeVisible();
});