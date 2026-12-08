const { expect } = require('@playwright/test');
const { customTest } = require('./Utils/fixtures.js');

customTest('Fixtures Demo', async ({ authenticatedPage, createOrder, dataBank }) => {
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator(".table").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(dataBank.productName);
})
