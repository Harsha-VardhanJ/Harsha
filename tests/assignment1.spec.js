import { test, expect } from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const userMail = 'hvj@gmail.com';
const userPassword = 'Qwerty@123';

async function login(page) {

    await page.goto(`${BASE_URL}/login`);
    await page.getByPlaceholder('you@email.com').fill(userMail);
    await page.getByPlaceholder('••••••').fill(userPassword);
    await page.locator('#login-btn').click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();

}

test('Create event, book and verify slot reduction', async({page}) => {
    await login(page);
})

