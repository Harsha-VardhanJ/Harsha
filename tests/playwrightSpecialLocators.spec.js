import { test, expect } from '@playwright/test';

test('Playwright Special Locators', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').check();
    await page.getByPlaceholder('Password').fill('Qwerty@123');
    await page.getByRole('button', {name: 'Submit'}).click();
    await expect(page.getByText('Success! The Form has been submitted successfully!.')).toBeVisible();

    await page.getByRole('link', {name: 'Shop'}).click();
    await page.locator("app-card").filter({hasText: 'Samsung Note 8'}).getByRole('button').click();

})