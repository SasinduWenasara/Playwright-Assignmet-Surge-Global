const BasePage = require('./basePage');

class EbayPage extends BasePage {
    constructor(page) {
        super(page);
        this.searchInputSelector = 'input[name="_nkw"]';
        this.searchButtonSelector = '#gh-search-btn';
    }

    async navigate() {
        await this.navigateTo('https://www.ebay.com/');
    }

    async searchForProduct(productName) {
        await this.fill(this.searchInputSelector, productName);
        await this.click(this.searchButtonSelector);
    }

    async clickProductByItemId(itemId) {
        const productSelector = `//a[contains(@href, "/itm/${itemId}")]`;
        const [productPage] = await Promise.all([
            this.getContext().waitForEvent('page'),
            this.page.locator(productSelector).first().click(),
        ]);
        return productPage;
    }
}

module.exports = EbayPage;
