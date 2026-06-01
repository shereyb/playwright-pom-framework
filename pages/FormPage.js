import { expect } from '@playwright/test';

class FormPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.submitButton = page.getByRole('button', { name: 'Login' });
    this.successMessage = page.locator('.flash.success');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async fillForm(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async verifyFormSubmitted() {
    await expect(this.successMessage).toBeVisible();
  }

  async fillAndSubmit(username, password) {
    await this.fillForm(username, password);
    await this.submitForm();
  }
}

module.exports = { FormPage };