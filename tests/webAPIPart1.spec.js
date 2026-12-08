import {test, expect, request} from '@playwright/test';
test.setTimeout(5 * 60 * 1000);
const {APIUtils} = require('./Utils/APIUtils');
const loginPayload = {userEmail: "chrisgayle@gmail.com", userPassword: "Qwerty@123"};
const orderPayload = {orders: [{country: "Austria", productOrderedId: "6960ea76c941646b7a8b3dd5"}]};
let response;

test.beforeAll(async () => {
    
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

})

test('@API API - Verify Place Order', async ({ page }) => {

  await page.addInitScript(value => {
    window.localStorage.setItem('token', value)
  }, response.token);  

  const productName = 'iphone 13 pro';
  const products = page.locator('.card-body');
  await page.goto('https://rahulshettyacademy.com/client');
   const userMail = 'chrisgayle@gmail.com';
  console.log(await products.locator('b').allTextContents());
  console.log(await products.locator('b').nth(2).textContent());

  await page.locator("button[routerlink*='myorders']").click();
  await page.locator(".table").waitFor();
  const rows = page.locator("tbody tr");

  for (let i = 0; i < await rows.count(); i++) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    if (response.orderId.includes(rowOrderId)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }

  const orderIdDetails = await page.locator(".col-text").textContent();
  expect(response.orderId.includes(orderIdDetails)).toBeTruthy();

})