const BasePage = require('./BasePage');
const { WAIT_FOR_PAGE_LOAD } = require('../test-data/config')

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.url = "https://www.floqast.com";
    this.identifier = page.locator('css=body .navbar5_container');
  }

  async gotoLoginPage() {
    await this.header.clickLogin();
    const locator = this.page.locator('css=#app .login-page');
    await locator.waitFor({ state: 'visible' }, WAIT_FOR_PAGE_LOAD);
  }
}

module.exports = HomePage;