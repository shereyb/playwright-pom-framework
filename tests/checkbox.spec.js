import { test, expect } from '@playwright/test';
import { CheckboxPage } from '../pages/CheckboxPage.js';

test('verify checkboxes', async ({ page }) => {
  const checkboxPage = new CheckboxPage(page);

  await checkboxPage.goto();
  
  // Verify second checkbox is already checked
  await checkboxPage.verifySecondIsChecked();

  // Click first checkbox
  await checkboxPage.checkFirstCheckbox();

  // Verify first is now checked
  await checkboxPage.verifyFirstIsChecked();
});