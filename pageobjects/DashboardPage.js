class DashboardPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.cart = page.locator('[routerlink*="cart"]');
    }

    async searchProductAddToCart(productName) {
        console.log(await this.products.locator('b').allTextContents());
        console.log(await this.products.locator('b').nth(2).textContent());
        const count = await this.products.count();

        for (let i = 0; i < count; ++i) {
            if (await this.products.locator('b').nth(i).textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                console.log("Product selected:", await this.products.locator('b').nth(i).textContent());
                break;
            }
        }
    }

    async navigateToCart(){
        await this.cart.click();
        await this.page.locator("div li").first().waitFor();
    }
}

module.exports = {DashboardPage};