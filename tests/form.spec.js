import { test } from '@playwright/test';
import { FormPage } from '../pages/FormPage.js';

test('fill and submit form', async ({ page }) => {
  const formPage = new FormPage(page);
  
  await formPage.goto();
  await formPage.fillAndSubmit('tomsmith', 'SuperSecretPassword!');
  await formPage.verifyFormSubmitted();
});

test('fill form step by step', async ({ page }) => {
  const formPage = new FormPage(page);
  
  await formPage.goto();
  await formPage.fillForm('tomsmith', 'SuperSecretPassword!');
  await formPage.submitForm();
  await formPage.verifyFormSubmitted();
});