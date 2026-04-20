const { test, expect } = require('@playwright/test');

test('By text', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
   
     // Validate URL
    console.log(await page.url());
    let url="https://testautomationpractice.blogspot.com/";
    await expect(page).toHaveURL(url);

    // Click using text
    await page.getByText("GUI Elements", { exact: true }).click();

  
    

    // Fill input using placeholder
    await page.getByPlaceholder("Enter Name").fill("Abhishek");

    // Select radio button using label
    await page.getByLabel("Male", { exact: true }).check();
    await expect(page.getByLabel("Male", {exact:true})).toBeChecked();

    // Check checkbox (FIXED)
    await page.getByRole('checkbox', { name: 'Sunday' }).check();
    await expect(page.getByRole('checkbox', { name: 'Sunday' })).toBeChecked();

    await page.getByRole('button',{name:"START", exact:true}).click();

    // Pause for debugging
    await page.pause();
});