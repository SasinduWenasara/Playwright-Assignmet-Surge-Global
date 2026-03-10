class ScrollHelper {
    constructor(page) {
        this.page = page;
    }

    async scrollToElement(locator, timeout = 2000) {
        try {
            let found = false;
            let attempts = 0;
            const maxAttempts = 50;

            while (!found && attempts < maxAttempts) {
                try {
                    // Check if element is visible in viewport
                    const isVisible = await this.page.evaluate(() => {
                        const element = document.evaluate(
                            "(//h2[normalize-space()='Explore related items'])[1]",
                            document,
                            null,
                            XPathResult.FIRST_ORDERED_NODE_TYPE,
                            null
                        ).singleNodeValue;
                        
                        if (!element) {
                            return false;
                        }
                        
                        const rect = element.getBoundingClientRect();
                        // Check if element is visible in viewport
                        return (
                            rect.top >= 0 &&
                            rect.top <= window.innerHeight &&
                            rect.left >= 0 &&
                            rect.left <= window.innerWidth
                        );
                    });
                    
                    console.log(`Attempt ${attempts + 1}: Element visible in viewport: ${isVisible}`);
                    
                    if (isVisible) {
                        console.log("Element is now visible! Stopping scroll.");
                        found = true;
                        break;
                    }
                    
                    // Element not visible yet, scroll down more
                    console.log(`Scrolling down...`);
                    await this.page.evaluate(() => window.scrollBy(0, 300));
                    await this.page.waitForTimeout(500);
                    attempts++;
                    
                } catch (error) {
                    console.log(`Error on attempt ${attempts + 1}:`, error.message);
                    attempts++;
                    await this.page.evaluate(() => window.scrollBy(0, 300));
                    await this.page.waitForTimeout(500);
                }
            }

            if (!found) {
                console.log(`Element not visible after ${maxAttempts} attempts`);
            }
            
            return found;
            
        } catch (error) {
            console.log("Error in scrollToElement:", error.message);
            return false;
        }
    }

    async scrollByPixels(pixels) {
        try {
            await this.page.evaluate((px) => window.scrollBy(0, px), pixels);
        } catch (error) {
            console.log("Error scrolling by pixels:", error.message);
        }
    }
}

module.exports = ScrollHelper;
