import { test, expect } from '@playwright/test';
import { url } from 'inspector';


test('Intercept Network Request Call', async ({ page }) => {

    const mail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const login = page.locator('[value="Login"]');
    const userMail = 'chrisgayle@gmail.com';
    const userPassword = 'Qwerty@123';
    await page.goto('https://rahulshettyacademy.com/client');
    await mail.fill(userMail);
    await password.fill(userPassword);
    await login.click();
    await page.waitForLoadState('networkidle');

    await page.locator("button[routerlink*='myorders']").click();
    await page.locator(".table").waitFor();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async (route) => {
            await route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" });
        }
    )

    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText('You are not authorize to view this order');

})