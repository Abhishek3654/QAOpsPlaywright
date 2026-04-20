const {test, expect}=require('@playwright/test');

test.describe.configure({mode:'parallel'});//Parallel execution
//test.describe.configure({mode:'serial'});//serial execution--if any test fail next test will skipped
test("@Web Popup Validation", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    
});

test("@Web Alert Popup", async ({page})=>{
    
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    page.once('dialog',dialog=> 
        {dialog.accept();  //1st alert   
        });
        await page.locator("#alertbtn").click();
        
        page.once('dialog', async dialog=>{
            await dialog.dismiss();  //2nd alert
        });
        await page.locator("#confirmbtn").click();
        
        //diff bet page.on() vs page.once()
        //     Single alert 	        ✅ once
        //      Multiple alerts     	✅ on
        //      Different alert actions	✅ once
        //      Same repeated behavior	✅ on
        
    });
    
    test("Mouse Hover", async({page})=>{
        
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        await page.locator("#mousehover").hover();
        

});
test("Iframe handling", async({page})=>{
        
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        const iframe=page.frameLocator("#courses-iframe");
        await iframe.locator("li a[href*='lifetime-access']:visible").click(); //visible locator selecct
        const textcheck =await iframe.locator(".text h2").textContent();
        console.log(textcheck.split(" ")[1]);
        

});


test("Screenshot", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    //Screenshot--only that locator level
    await page.locator("#displayed-text").screenshot({path:"partialScreenshot.png"});
    await page.locator("#hide-textbox").click();
    //Screenshot--full page
    await page.screenshot({path:'scrrenshot.png'}); 
    await expect(page.locator("#displayed-text")).toBeHidden();

});

test("Visual Comparison", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});