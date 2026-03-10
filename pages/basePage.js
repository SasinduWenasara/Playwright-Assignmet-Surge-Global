class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async fill(selector, text) {
        await this.page.fill(selector, text);
    }

    async click(selector) {
        await this.page.click(selector);
    }

    async locator(selector) {
        return this.page.locator(selector);
    }

    async waitForLoadState(state = 'domcontentloaded') {
        await this.page.waitForLoadState(state);
    }

    async waitForTimeout(ms) {
        await this.page.waitForTimeout(ms);
    }

    async evaluate(fn) {
        return await this.page.evaluate(fn);
    }

    getContext() {
        return this.page.context();
    }
}

module.exports = BasePage;
