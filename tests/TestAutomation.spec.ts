
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
});
// Test Case 1: Enter Name, Email and Phone
test("Verify Name, Email and Phone fields", async ({ page }) => {

   await page.locator("#name").fill("techpanda");
    await page.locator("#email").fill("tech@gmail.com");
    await page.getByPlaceholder("Enter Phone").fill("1234567890");

});

// Test Case 2: Select Gender
test("Verify Gender Selection", async ({ page }) => {

   await page.locator("#male").check();

});

// Test Case 3: Select Checkboxes
test("Verify Checkbox Selection", async ({ page }) => {


    const elements = page.locator("//input[@type='checkbox']");

    const count = await elements.count();

    console.log("Total Checkboxes:", count);

    for (let i = 0; i < count; i++) {
        if (i === 3) {
            await elements.nth(i).check();
        }
    }

});

// Test Case 4: Get Country Dropdown Options
test("Verify Country Dropdown Options", async ({ page }) => {


    const country = page.locator("#country");

    const options = await country.locator("option").all();

    console.log("Total Country Options:", options.length);

    for (const option of options) {
        console.log(await option.getAttribute("value"));
    }

});

// Test Case 5: Get Colors Dropdown Options
test("Verify Colors Dropdown Options", async ({ page }) => {


    const colors = page.locator("#colors");

    const options = await colors.locator("option").all();

    console.log("Total Colors Options:", options.length);

    for (const option of options) {
        console.log(await option.getAttribute("value"));
    }

});

// Test Case 6: Get Animals Dropdown Options
test("Verify Animals Dropdown Options", async ({ page }) => {


    const animals = page.locator("#animals");

    const options = await animals.locator("option").all();

    console.log("Total Animals Options:", options.length);

    for (const option of options) {
        console.log(await option.getAttribute("value"));
    }

});

// Test Case 7: Select Date
test("Verify Date Selection", async ({ page }) => {


    await page.locator("#datepicker").fill("10/21/2026");

    await page.locator("#txtDate").click();

    await page.locator(
        "//table[@class='ui-datepicker-calendar']/tbody/tr[4]/td[4]"
    ).click();

});

/*  Test Case 8 : Single File Upload
test("Single File Upload", async ({ page }) => {

    await page.locator("#singleFileInput").setInputFiles(
"C:\Users\LAPTOP\OneDrive\Documents\e-Nomination_Gokila.pdf"
        );

    await page.locator("//button[@type='submit'][1]").click();

    await expect(page.locator("#singleFileStatus"))
        .toContainText("Gokila.docx");

});

//  Test case 9 : Multiple File Upload
test("Multiple File Upload", async ({ page }) => {

    await page.locator("#multipleFilesInput").setInputFiles([
        "C:\Users\LAPTOP\OneDrive\Documents\e-Nomination_Gokila.pdf",
        "C:\Users\LAPTOP\OneDrive\Documents\e-Nomination_Gokila.pdf",
        "C:\Users\LAPTOP\OneDrive\Documents\Syallbus.xlsx"
    ]);

    await page.locator("//button[@type='submit'][2]").click();

    await expect(page.locator("#multipleFilesStatus"))
        .toBeVisible();

});*/


// Test Case 10: Verify Start and Stop Buttons
test("Verify Start and Stop Buttons", async ({ page }) => {


    await page.locator("[name='start']").click();

    await page.waitForTimeout(3000);

    await page.locator("[name='stop']").click();

});

// Test Case 11: Verify Alert Button
test("Verify Alert Button", async ({ page }) => {


    page.once("dialog", async (dialog) => {
        console.log("Alert Message:", dialog.message());
        await dialog.accept();
    });

    await page.locator("#alertBtn").click();

});
