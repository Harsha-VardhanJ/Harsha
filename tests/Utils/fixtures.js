const { test, request } = require('@playwright/test');
const {APIUtils} = require('./APIUtils');

const userMail = 'chrisgayle@gmail.com';
const userPassword = 'Qwerty@123';
const loginPayload = { userEmail: "chrisgayle@gmail.com", userPassword: "Qwerty@123" };
const orderPayload = { orders: [{ country: "Austria", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };

const customTest = test.extend({

    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        const mail = page.locator('#userEmail');
        const password = page.locator('#userPassword');
        const login = page.locator('[value="Login"]');
        await page.goto('https://rahulshettyacademy.com/client');
        await mail.fill(userMail);
        await password.fill(userPassword);
        await login.click();
        await page.waitForLoadState('networkidle');
        await use(page);
        await context.close();
    },

    createOrder: async ({ }, use) => {
        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload);
        const response = await apiUtils.createOrder(orderPayload);
        await use(response);
        await apiContext.dispose();
    },

    dataBank: {
        productName: "IPHONE 13 PRO"
    }

});

module.exports = {customTest};