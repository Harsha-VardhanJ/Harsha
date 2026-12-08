// const {test, expect} = require('@playwright/test');
import { test, expect } from '@playwright/test'

test('@Web Launch website', async ({ page }) => {

  const userName = page.locator('#username');
  const password = page.locator('[type="password"]');
  const signIn = page.locator('#signInBtn');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await page.title());
  await userName.fill('rahulshetty');
  await password.fill('Learning@830$3mK2');
  await signIn.click();
  console.log(await page.locator('[style*="block"]').textContent());
  await expect(page.locator('[style*="block"]')).toContainText('Incorrect');
  await userName.fill('');
  await userName.fill('rahulshettyacademy');
  await page.locator('.radiotextsty').last().click();
  await expect(page.locator('.radiotextsty').last()).toBeChecked();
  await page.locator('#okayBtn').click();
  await page.locator('select.form-control').selectOption('teach');
  await page.locator('#terms').check();
  await page.locator('#terms').uncheck();
  expect(await page.locator('#terms').isChecked()).toBeFalsy();
  await signIn.click();
  // console.log(await page.locator('.card-body a').first().textContent());
  // console.log(await page.locator('.card-body a').nth(1).textContent());
  // console.log(await page.locator('.card-body a').allTextContents());

})

test('Launch Client App', async ({ page }) => {

  const mail = page.locator('#userEmail');
  const password = page.locator('#userPassword');
  const login = page.locator('[value="Login"]');
  const userMail = 'chrisgayle@gmail.com';
  const userPassword = 'Qwerty@123';
  const productName = 'iphone 13 pro';
  const products = page.locator('.card-body');
  await page.goto('https://rahulshettyacademy.com/client');
  await mail.fill(userMail);
  await password.fill(userPassword);
  await login.click();
  await page.waitForLoadState('networkidle');
  console.log(await products.locator('b').allTextContents());
  console.log(await products.locator('b').nth(2).textContent());
  const count = await products.count();

  for (let i = 0; i < count; ++i) {
    if (await products.locator('b').nth(i).textContent() === productName) {
      await products.nth(i).locator("text= Add To Cart").click();
      console.log("Product selected:", await products.locator('b').nth(i).textContent());
      break;
    }
  }

  await page.locator('[routerlink*="cart"]').click();
  // await page.pause();

  await page.locator("div li").first().waitFor();
  const isProductAdded = await (page.locator("h3:has-text('iphone 13 pro')")).isVisible();
  expect(isProductAdded).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page.locator('.text-validated').first().fill("1122334455667788")
  await page.locator(".ddl").first().selectOption("11");
  await page.locator(".ddl").last().selectOption("30");
  await page.locator(".txt").nth(1).fill("753");
  await page.locator(".txt").nth(2).fill("Chris Gayle");

  await expect(page.locator(".mt-5 label")).toHaveText(userMail);
  await page.locator("[placeholder='Select Country']").pressSequentially('united', { delay: 150 });
  const dropDownValues = page.locator(".ta-results");
  await dropDownValues.waitFor();
  const optionsCount = await dropDownValues.locator("button").count();

  for (let i = 0; i < optionsCount; i++) {
    const countryText = await dropDownValues.locator("button").nth(i).textContent();
    if (countryText === " United Kingdom") {
      await (dropDownValues.locator("button").nth(i)).click();
      break;
    }
  }

  await page.locator(".action__submit").click();

  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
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

})


test('@Web Handling new tab', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const documentLinkText = page.locator('[href*="documents-request"]');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  console.log(await documentLinkText.textContent());
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLinkText.click()
  ])
  const redText = await newPage.locator(".im-para.red").textContent();
  console.log(redText);
  const arrayText = redText.split('@');
  const mail = arrayText[1].split(" ")[0];
  console.log(mail);
  await page.locator('#username').fill(mail);
  console.log(await page.locator('#username').textContent());
  console.log(await page.locator('#username').inputValue());
  await page.pause();

})