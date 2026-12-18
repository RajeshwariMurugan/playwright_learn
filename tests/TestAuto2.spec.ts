
import { test, expect } from "@playwright/test";

test("Automate the automation website", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#name").fill("techpanda");
    await page.locator("#email").fill("tech@gmail.com");
    await page.getByPlaceholder("Enter Phone").fill("1234567890");
    await page.locator("#male").check();

    const elements = await page.locator("//input[@type='checkbox']").all();

    for (let i = 0; i < elements.length; i++) {
        if (i === 3) {
            await elements[i].check();
        }
    }

    // Correct country dropdown locator
    const country = page.locator("#country");

    // Get all dropdown options
    const options = await country.locator("option").all();

    console.log("Total options:", options.length);

    for (let i = 0; i < options.length; i++) {
        console.log( await options[i].getAttribute("value"));
        //console.log("Text:", await options[i].textContent());    
    }

        const colors = page.locator("#colors");

    // Get all dropdown options
    const options2 = await colors.locator("option").all();

    console.log("Total options:", options2.length);

    for (let i = 0; i < options2.length; i++) {
        console.log( await options2[i].getAttribute("value"));
       // console.log("Text:", await options2[i].textContent());    
    }

        const animals = page.locator("#animals");

    // Get all dropdown options
    const options3 = await animals.locator("option").all();

    console.log("Total options:", options3.length);

    for (let i = 0; i < options3.length; i++) {
        console.log( await options3[i].getAttribute("value"));
       // console.log("Text:", await options3[i].textContent());    
    }


    await page.locator("#datepicker").fill("10/21/2026");
    await page.locator("#txtDate").click();
    await page.locator("//table[@class='ui-datepicker-calendar']/tbody/tr[4]/td[4]").click();

    //  const file1 = page.locator("#singleFileInput");
    //      await file1.setInputFiles("C:\Users\LAPTOP\OneDrive\Documents\notes.docx");

    //  page.locator("//button[@type='submit'][1]").click;
    // console.log(await page.locator("#singleFileStatus").textContent());

    // const files=  page.locator("#multipleFilesInput");
    // await files.fill("C:\Users\LAPTOP\OneDrive\Documents\notes.docx");
    // await files.fill("C:\Users\LAPTOP\OneDrive\Documents\notes.docx");


    await page.locator("[name='start']").click();
    await page.waitForTimeout(3000); // Wait 3 seconds
    await page.locator("[name='stop']").click();


    page.once("dialog", async(dialog)=>{
     await dialog.accept();
});

await page.locator("#alertBtn").click();


});
