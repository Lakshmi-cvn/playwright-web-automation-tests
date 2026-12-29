import{test,expect } from '@playwright/test';
test('successfull login to SauceDemo', async({page}) =>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory\.html$/);
});
test('login with invalid password', async({page}) =>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('invalid_password');
await page.locator('#login-button').click();
await expect(page.locator('[data-test="error"]')).toBeVisible();
await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match')
;  
});
