const { test, expect } = require('@playwright/test');

test('Date Picker2', async ({ page }) => {

    const month = "May";
    const date = "14";
    const year = "2026";

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#txtDate").click();

    // 🎯 Select month
    await page.locator(".ui-datepicker-month")
    .selectOption({ label: month });
    // 🎯 Select year
    await page.locator(".ui-datepicker-year")
    .selectOption({ label: year });
    //Select date
    await page.locator(".ui-datepicker-calendar")
    .getByText(date, { exact: true }).click();
});

test("Date Picker 1", async({page})=>{

    const month = "May";
    const date = "14";
    const year = "2026";

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#datepicker").click();

    //select month & year
    while(true)
    {
        const currentMonth=await page.locator(".ui-datepicker-month").textContent();
        const currentYear=await page.locator(".ui-datepicker-year").textContent();
    
        if(currentMonth.includes(month) && currentYear.includes(year))
        {
            break;
        }

            await page.locator(".ui-datepicker-next").click();
    }
    
    //select date
    await page.locator(".ui-datepicker-calendar")
    .getByText(date, {exact:true}).click();

});

test("Date Picker 3", async({page})=>{

    const month = "May";
    const date = "14";
    const year = "2026";

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#start-date").click();
    page.pause();

});