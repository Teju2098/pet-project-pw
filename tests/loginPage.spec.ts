import { test, expect } from '@playwright/test';

test.describe('Login Feature test', ()=> {
    test ("Should allow me to login into the website with correct id & pass", async ({ page })=> {
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder("Username").fill("standard_user");
        await page.getByPlaceholder("Password").fill("secret_sauce");
        await page.locator(".submit-button").click();
    });

    test ("Should throw a error for login into the website with wrong id & pass", async ({ page })=> {
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder("Username").fill("standard");
        await page.getByPlaceholder("Password").fill("secret");
        await page.locator(".submit-button").click();
        expect(await page.locator("h3[data-test='error']").textContent()).toContain("Epic sadface: Username and password do not match any user in this service");
        console.log(await page.locator("h3[data-test='error']").textContent());
    });
       
    
})

