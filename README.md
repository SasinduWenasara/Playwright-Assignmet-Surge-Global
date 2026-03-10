# Playwright eBay Test Framework

A robust test automation framework built with Playwright and JavaScript, following the **Page Object Model (POM)** pattern for maintainable and scalable test automation.

## Project Structure

```
Playwright Assignment/
├── pages/
│   ├── basePage.js              # Base class with common page methods
│   ├── ebayPage.js              # eBay home page object
│   └── productPage.js           # Product page object
├── tests/
│   └── relatedProducts.spec.js  # Test specification file
├── utils/
│   └── scrollHelper.js          # Utility for scrolling with lazy loading
├── playwright.config.js         # Playwright configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## Framework Overview

This framework tests eBay's "Explore related items" section visibility by:
1. Navigating to eBay home page
2. Searching for a specific product
3. Clicking on the search result to open the product page
4. Scrolling to find and validate the "Explore related items" section

## Architecture: Page Object Model (POM)

The framework follows the POM pattern to:
- **Separate concerns** - Keep test logic separate from page interactions
- **Improve maintainability** - Update selectors in one place
- **Enable reusability** - Share page objects across multiple tests
- **Enhance readability** - Clear, descriptive test code

### File Descriptions

#### `pages/basePage.js`
The base page class containing common methods used by all page objects:
- `navigateTo(url)` - Navigate to a URL
- `fill(selector, text)` - Fill input fields
- `click(selector)` - Click elements
- `locator(selector)` - Get element locator
- `waitForLoadState(state)` - Wait for page load state
- `evaluate(fn)` - Execute JavaScript on the page

#### `pages/ebayPage.js`
eBay home page object with search functionality:
- `navigate()` - Go to eBay home page
- `searchForProduct(productName)` - Search for a product
- `clickProductByItemId(itemId)` - Click on a product by item ID and handle new tab

#### `pages/productPage.js`
Product page object for product-specific actions:
- `waitForPageLoad()` - Wait for product page to load
- `scrollToRelatedProducts()` - Scroll to "Explore related items" section
- `getRelatedProductsElement()` - Get the related products element

#### `utils/scrollHelper.js`
Utility class for intelligent scrolling with lazy loading support:
- `scrollToElement(locator, timeout)` - Scroll down until element is visible in viewport
- Handles lazy-loaded content by continuously checking element visibility
- Stops scrolling immediately when element appears

#### `tests/relatedProducts.spec.js`
Main test file that verifies the "Explore related items" section is displayed

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Install Playwright browsers:**
```bash
npx playwright install
```

### Configuration

Edit `playwright.config.js` to customize:
- Browser type (chromium, firefox, webkit)
- Timeout settings
- Headless/headed mode
- Video/screenshot recording
- Retry logic

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests with headed browser (see browser actions)
```bash
npx playwright test --headed
```

### Run specific browser
```bash
npx playwright test --project=chromium
```

### Run with headed chromium
```bash
npx playwright test --project=chromium --headed
```

### Run with debug mode
```bash
npx playwright test --debug
```

### View test report
```bash
npx playwright show-report
```

## Test Details

### Test Name
`Verify that the related products are displayed for the main item under the "Explore related items"`

### Test Flow
1. Navigate to eBay home page
2. Search for "Casio Edifice Scuderia Toro Rosso Limited Edition"
3. Click on the first search result (Item ID: 297361315815)
4. Wait for product page to load
5. Scroll down until "Explore related items" section is visible
6. Validate that the section is displayed

### Expected Result
The "Explore related items" section is found and visible on the product page

##  How to Add New Tests

### Step 1: Create a new page object (if needed)
```javascript
// pages/newPage.js
const BasePage = require('./basePage');

class NewPage extends BasePage {
    constructor(page) {
        super(page);
        this.selector = 'element-selector';
    }

    async doSomething() {
        await this.click(this.selector);
    }
}

module.exports = NewPage;
```

### Step 2: Create a new test file
```javascript
// tests/newTest.spec.js
const { test, expect } = require('@playwright/test');
const NewPage = require('../pages/newPage');

test('Test description', async ({ page }) => {
    const newPage = new NewPage(page);
    await newPage.doSomething();
    // Add assertions
});
```

## Scroll Helper - Lazy Loading Handling

The `ScrollHelper` is designed specifically for pages with lazy-loaded content:

**How it works:**
1. Scrolls down incrementally (300px per scroll)
2. After each scroll, checks if the target element is visible in the viewport
3. Stops as soon as the element becomes visible
4. Returns `true` if element is found, `false` if max attempts exceeded
5. Max attempts: 50 (prevents infinite loops)

**XPath used:**
```xpath
(//h2[normalize-space()='Explore related items'])[1]
```

## Best Practices

1. **Use Page Object Model** - Keep test logic separate from page selectors
2. **Reuse utilities** - Use `ScrollHelper` for any lazy-loaded content
3. **Add meaningful logs** - Console logs help debug test failures
4. **Constants for data** - Keep test data (URLs, item IDs) as constants
5. **Wait for load states** - Always wait for page/element load states
6. **Error handling** - Use try-catch where appropriate

## Dependencies

- **@playwright/test** - Playwright testing framework
- **playwright** - Browser automation library

##  Troubleshooting

### Test timeout exceeded
- Increase timeout in `playwright.config.js`
- Check internet connection (eBay load time)
- Verify element selectors are correct

### Element not found
- Run with `--headed` to see what's happening
- Check console logs
- Verify XPath is correct
- Increase scroll attempts in `scrollHelper.js`

### New tab not detected
- Ensure `waitForEvent('page')` is set before clicking link
- Check if element opens new tab or same tab

##  Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [XPath Tutorial](https://www.w3schools.com/xml/xpath_intro.asp)

##  License

This project is for educational purposes.

## Author

Playwright Test Framework for eBay Product Testing