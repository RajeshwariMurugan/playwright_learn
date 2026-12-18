import{test,expect}from "@playwright/test";


test("test automation", async ({ page }) => {
    console.log("Welcome");
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByRole("link",{name:'PlaywrightPractice'}).click();
    console.log(await page.title()); 

   await page.getByRole("button",{name:'Primary Action'}).click();  

   await page.getByLabel("Username:").fill("Rajeshwari");
   const checkbox = page.getByRole("checkbox",{name:"Accept terms"});
  await checkbox.click();

const status = await checkbox.isChecked();

 console.log(status); // true or false

   // await page.getByRole('menuitem', { name: 'Contact' }).click();

   const submitButton = page.getByRole('button', { name: 'Submit Form' });
   await submitButton.click();
   console.log(page.url());         // Current URL

   const links = page.getByText('link');
   await links.click();
   console.log(await page.url());         // Current URL

   await page.getByLabel("Email Address:").fill("rajeshwari@example.com");
   await page.getByLabel("Password:").fill("admin@123");
   await page.getByLabel("Your Age:").fill("25");

   const checkboxs=page.getByRole('radio', { name: ' Standard' })
   await checkboxs.check(); 
   console.log(await checkboxs.isChecked()); // true or false

   await page.getByPlaceholder("Enter your full name").fill("rajeshwari");
   await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("123-456-7890");
   await page.getByPlaceholder("Type your message here...").fill("  Hello, this is a test message.");   
   await page.getByPlaceholder("Search products...").fill("bags");
   await page.getByRole('button', { name: 'Search' }).click();

   await expect(page.getByAltText("logo image")).toBeVisible();

   await page.getByTitle("Home page link").click();
   console.log(await page.url());       

   await page.getByTitle("Click to save your changes").click();
 
})
