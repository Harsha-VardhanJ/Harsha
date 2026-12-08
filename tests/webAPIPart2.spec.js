import { test, expect } from '@playwright/test';
const userMail = 'chrisgayle@gmail.com';
const userPassword = 'Qwerty@123';
let webContext;

test.beforeAll(async ({ browser }) => {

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
    await context.storageState({ path: 'state.json' });
    webContext = await browser.newContext({ storageState: 'state.json' });

})

test('@API Storage State testing', async () => {

    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const productName = 'iphone 13 pro';
    const products = page.locator('.card-body');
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