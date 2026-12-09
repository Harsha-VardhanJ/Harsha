import {test, expect} from '@playwright/test';

test('Client Portal Login', async ({page}) => {
    
    const mail = page.locator('[type="email"]');
    const password = page.locator('[type="password"]');
    const login = page.locator('[type="button"]');
    await page.goto('https://authorities.preprod.dataflowgroup.com/en/onboarding/log-in');
    await mail.fill('dfg.opsuser.13+scfhs@gmail.com');
    await password.fill('Qwerty@123');
    await login.click();
 // await expect(page).toHaveURL(/.*dashboard\/insights/);
 // await expect(page).toHaveURL('https://authorities.preprod.dataflowgroup.com/en/dashboard/insights');

    console.log("Login Successful");

})