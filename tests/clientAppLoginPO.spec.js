const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const { customTest } = require('./Utils/test-base');
const dataset = JSON.parse(JSON.stringify(require('./Utils/placeOrderTestData.json')));

test.describe.configure({mode: 'serial'});
customTest('@db-mutate Login and Create Order', async ({ page, testDataForOrder }) => {
    const poManager = new POManager(page);

    const loginPage = await poManager.getLoginPage();
    await loginPage.navigateToLogin();
    await loginPage.validLogin(testDataForOrder.userMail, testDataForOrder.userPassword);

    const dashboardPage = await poManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    const cartPage = await poManager.getCartPage();
    await cartPage.verifyProductAdded(testDataForOrder.productName);
    await cartPage.cardAndShippingDetails(testDataForOrder.userMail);
    await cartPage.createOrder();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").last().textContent();
    console.log(orderId);
});

for (const data of dataset) {

    test(`@db-mutate Create Order of ${data.productName}`, async ({ page }) => {

        const poManager = new POManager(page);

        const loginPage = await poManager.getLoginPage();
        await loginPage.navigateToLogin();
        await loginPage.validLogin(data.userMail, data.userPassword);

        const dashboardPage = await poManager.getDashboardPage();
        await dashboardPage.searchProductAddToCart(data.productName);
        await dashboardPage.navigateToCart();

        const cartPage = await poManager.getCartPage();
        await cartPage.verifyProductAdded(data.productName);
        await cartPage.cardAndShippingDetails(data.userMail);
        await cartPage.createOrder();

        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").last().textContent();
        console.log(orderId);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator(".table").waitFor();
        const rows = page.locator("tbody tr");

        for (let i = 0; i < await rows.count(); i++) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }

        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();

    });

};
