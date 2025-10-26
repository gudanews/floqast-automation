
class Header {
  constructor(page) {
    this.page = page;
    this.locator = page.locator('main header');
    this.supportLink = page.locator('css=.navbar5_top-bar-wrapper a:nth-child(1)'); //Suggest to create a easier accessible tag
    this.loginLink = page.locator('css=.navbar5_top-bar-wrapper a:nth-child(2)'); //Suggest to create a easier accessible tag
  }

  async clickSupport() {
    await this.supportLink.click();
    console.log("Click support links on header");
  }

  async clickLogin() {
    await this.loginLink.click();
    console.log("Click login links on header");
  }
}

module.exports = Header;