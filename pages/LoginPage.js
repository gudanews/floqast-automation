const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.url = "https://www.floqast.app/login";
    this.identifier = page.locator('css=#app .login-page');
    this.emailInput = page.locator('input#emailInput');
    this.passwordInput = page.locator('input#passInput');
    this.submitButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error-message');
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
    console.log("Adding email address [%s]", email);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
    console.log("Adding password [%s]", password);
  }

  async clickLogin() {
    await this.submitButton.click();
    console.log("Clicking the login button");
  }

  // Use email and password to perform login
  async loginWithCredential(email, password) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage() {
    await this.errorMessage.waitFor({ state: 'visible' });
    const message = await this.errorMessage.textContent();
    console.log("Get login error message\n%s", message);
    return message;
  }
}

module.exports = LoginPage;