const Header = require('./components/Header');
const Footer = require('./components/Footer');
const { WAIT_FOR_PAGE_LOAD } = require('../test-data/config')

class BasePage {
  
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
    this.footer = new Footer(page);
  }

  async goto(url) {
    await this.page.goto(url);
    console.log("Goto URL [%s]", url);
  }

  async launch() {
    await this.page.goto(this.url);
    console.log("Launched page");
    await this.identifier.waitFor({ state: 'visible' }, WAIT_FOR_PAGE_LOAD);
  }

}

module.exports = BasePage;