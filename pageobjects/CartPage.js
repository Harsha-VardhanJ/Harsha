const { expect } = require('@playwright/test');
class CartPage {
    constructor(page) {
        this.page = page;
        this.checkout = page.locator("text=Checkout");
        this.creditCardNumber = page.locator('.text-validated').first();
        this.expiryMonth = page.locator(".ddl").first();
        this.expiryYear = page.locator(".ddl").last();
        this.cvv = page.locator(".txt").nth(1);
        this.name = page.locator(".txt").nth(2);
        this.email = page.locator(".mt-5 label");
        this.country = page.locator("[placeholder='Select Country']");
        this.placeOrder = page.locator(".action__submit");
    }

    async verifyProductAdded(productName) {
        const isProductAdded = await (this.page.locator("h3").filter({hasText: productName})).isVisible();
        expect(isProductAdded).toBeTruthy();
        await this.checkout.click();
    }

    async cardAndShippingDetails(userMail) {
        await this.creditCardNumber.fill("1122334455667788")
        await this.expiryMonth.selectOption("11");
        await this.expiryYear.last().selectOption("30");
        await this.cvv.fill("753");
        await this.name.fill("Chris Gayle");
        await expect(this.email).toHaveText(userMail);
        await this.country.pressSequentially('united', { delay: 150 });
        const dropDownValues = this.page.locator(".ta-results");
        await dropDownValues.waitFor();
        const optionsCount = await dropDownValues.locator("button").count();

        for (let i = 0; i < optionsCount; i++) {
            const countryText = await dropDownValues.locator("button").nth(i).textContent();
            if (countryText === " United Kingdom") {
                await (dropDownValues.locator("button").nth(i)).click();
                break;
            }
        }
    }

    async createOrder() {
        await this.placeOrder.click();
    }
}

module.exports = { CartPage }

