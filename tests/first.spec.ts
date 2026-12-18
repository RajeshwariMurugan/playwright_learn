import{test,expect}from "@playwright/test";

test("verify that the title of the page is correct",async({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle(/Google/);
    console.log("The title of the page is correct");
    console.log("Finished");
})


test("test",async({page})=>{
    await page.goto("https://www.facebook.com/");
    await expect(page).toHaveTitle(/Facebook/);
    console.log("The title of the page is correct");
    console.log("Finished");
})