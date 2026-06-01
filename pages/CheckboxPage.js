import { expect } from '@playwright/test';

class CheckboxPage {
  constructor(page) {
    this.page = page;
    this.checkboxes = page.locator('input[type="checkbox"]');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/checkboxes');
  }

  async checkFirstCheckbox() {
    await this.checkboxes.first().click();
  }

  async verifyFirstIsChecked() {
    await expect(this.checkboxes.first()).toBeChecked();
  }

  async verifySecondIsChecked() {
    await expect(this.checkboxes.nth(1)).toBeChecked();
  }
}

module.exports = { CheckboxPage };