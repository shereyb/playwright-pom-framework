import { expect } from '@playwright/test';

class DynamicLoadingPage {
  constructor(page) {
    this.page = page;
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.loadingIndicator = page.locator('#loading');
    this.finishText = page.locator('#finish');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
  }

  async clickStart() {
    await this.startButton.click();
  }

  async waitForLoading() {
  // Wait for loading to disappear with longer timeout
  await this.loadingIndicator.waitFor({ state: 'hidden', timeout: 60000 });
}

  async verifyFinishMessage() {
    await expect(this.finishText).toContainText('Hello World!');
  }
}

module.exports = { DynamicLoadingPage };