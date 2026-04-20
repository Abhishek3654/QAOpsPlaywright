const {test, expect} = require('@playwright/test');

 test('Browser contextPlaywright test', async ({browser})=>
{
//Playwright code-

//chrome=plugin/cookies
    const context= await browser.newContext(); //open fresh browser without any cookies or data
    const page= await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/")

});

test.only('First Playwright test', async ({page})=>
{
//Playwright code-

//chrome=plugin/cookies

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    //get title-assertion
    console.log(await page.title());//print title
    await expect(page).toHaveTitle("OrangeHRM");

    //css locator only 
    const userName= page.locator('[name="username"]');
    const password=page.locator('[name="password"]');
    await userName.waitFor();   //wait 
    await userName.fill("Admin12");   
    await password.fill("admin123");

    const submitBtn=page.locator('[type="submit"]');
    await submitBtn.click();
    console.log(await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent());
    await expect(page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']")).toContainText('Invalid credentials');

    //clear exist username and fill new 
    await userName.fill("Admin")
    await password.fill("admin123")
    await submitBtn.click();
    await expect(page.locator('h6:has-text("Dashboard")')).toBeVisible();
    console.log(await page.locator('h6:has-text("Dashboard")').textContent());
});