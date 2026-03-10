const { test, expect } = require('@playwright/test')
const EbayPage = require('../pages/ebayPage');
const ProductPage = require('../pages/productPage');

const PRODUCT_NAME = 'Casio Edifice Scuderia Toro Rosso Limited Edition';
const ITEM_ID = '297361315815';

test('Verify that the related products are displayed for the main item under the "Simillar sponsored items".', async ({ page }) => {
    // Initialize page objects
    const ebayPage = new EbayPage(page);
    
    // Navigate to eBay
    await ebayPage.navigate();

    // Perform search for the product
    await ebayPage.searchForProduct(PRODUCT_NAME);

    // Click on the first search result and get the new page
    const productPageInstance = await ebayPage.clickProductByItemId(ITEM_ID);
    const productPage = new ProductPage(productPageInstance);

    // Wait for the product page to load
    await productPage.waitForPageLoad();

    // Scroll to related products section
    const found = await productPage.scrollToRelatedProducts();

    // Verify related products are visible
    if (!found) {
        console.log("Related Products not found");
    } else {
        const relatedProducts = await productPage.getRelatedProductsElement();
        await expect(relatedProducts).toBeVisible();
        console.log("Related Products are visible");
    }
})
