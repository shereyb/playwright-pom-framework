import { test, expect } from '@playwright/test';
import { DropdownPage } from '../pages/DropdownPage.js';

test('select option 1', async ({ page }) => {
  const dropdownPage = new DropdownPage(page);
  
  await dropdownPage.goto();
  await dropdownPage.selectOption('1');
  await dropdownPage.verifyOptionSelected('1');
});

test('select option 2', async ({ page }) => {
  const dropdownPage = new DropdownPage(page);
  
  await dropdownPage.goto();
  await dropdownPage.selectOption('2');
  await dropdownPage.verifyOptionSelected('2');
});