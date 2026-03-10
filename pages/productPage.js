const BasePage = require('./basePage');
const ScrollHelper = require('../utils/scrollHelper');

class ProductPage extends BasePage {
    constructor(page) {
        super(page);
        this.relatedProductsSelector = "//h2[normalize-space()='Explore related items']";
        this.scrollHelper = new ScrollHelper(page);
    }

    async waitForPageLoad() {
        await this.waitForLoadState('domcontentloaded');
    }

    async scrollToRelatedProducts() {
        console.log("Starting scroll to related products...");
        const relatedProducts = this.locator(this.relatedProductsSelector);
        const found = await this.scrollHelper.scrollToElement(relatedProducts);
        if (found) {
            console.log("Successfully scrolled to related products");
        } else {
            console.log("Failed to find related products - it may not exist on this product page");
        }
        return found;
    }

    async getRelatedProductsElement() {
        return this.locator(this.relatedProductsSelector);
    }
}

module.exports = ProductPage;
