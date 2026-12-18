import { test, expect } from '@playwright/test';

test('OrangeHrm page open',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log(page.title);
    await expect(page).toHaveTitle(/HRM/);

         await page.locator('[name="username"]').fill("Admin");
        await page.locator('[name="password"]').fill("admin123");
       await page.getByRole('button', { name: 'Login' }).click();
});