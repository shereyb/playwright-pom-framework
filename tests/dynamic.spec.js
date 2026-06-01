import { test } from '@playwright/test';
import { DynamicLoadingPage } from '../pages/DynamicLoadingPage.js';

test('dynamic loading page', async ({ page }) => {
  const dynamicPage = new DynamicLoadingPage(page);
  
  await dynamicPage.goto();
  await dynamicPage.clickStart();
  await dynamicPage.waitForLoading();  // Wait for spinner to disappear
  await dynamicPage.verifyFinishMessage();
});