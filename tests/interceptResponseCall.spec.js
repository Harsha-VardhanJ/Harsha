import { test, expect, request } from '@playwright/test';
const { APIUtils } = require('./Utils/APIUtils');
const loginPayload = { userEmail: "chrisgayle@gmail.com", userPassword: "Qwerty@123" };
const orderPayload = { orders: [{ country: "Austria", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };
let response;
let fakeOrderResponse = { data: [], message: "No Orders" };

test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

})

test('Intercept Network Response Call', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token);

    const productName = 'iphone 13 pro';
    const products = page.locator('.card-body');
    await page.goto('https://rahulshettyacademy.com/client');
    const userMail = 'chrisgayle@gmail.com';
    console.log(await products.locator('b').allTextContents());
    console.log(await products.locator('b').nth(2).textContent());

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async (route) => {
            //  const response = await page.request.fetch(route.request());
            const response = await route.fetch();
            //  let body = JSON.stringify(fakeOrderResponse);
            await route.fulfill(
                {
                    response,
                    json: fakeOrderResponse
                }
            )
        }
    )

    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());

})