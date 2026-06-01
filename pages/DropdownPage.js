import { expect } from '@playwright/test';

class DropdownPage {
  constructor(page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/dropdown');
  }

  async selectOption(optionValue) {
    await this.dropdown.selectOption(optionValue);
  }

  async verifyOptionSelected(optionText) {
    await expect(this.dropdown).toHaveValue(optionText);
  }

  async getSelectedValue() {
    return await this.dropdown.inputValue();
  }
}

module.exports = { DropdownPage };