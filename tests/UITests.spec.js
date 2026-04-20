const{test, expect}=require('@playwright/test');

test('Child window/Tab handle' , async({browser})=>
{

    //Use browser because multiple tab/window handling
    const context= await browser.newContext(); 
    const page= await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");

    const newTabBtn=page.locator(':text("New Tab")');
   
    const [newPage]= await Promise.all([
    //Listners to wait for page event happened
    context.waitForEvent('page'),  //Listen for any new page
    newTabBtn.click(),  //don't write await here
    ]); //new tab open

    await newPage.waitForLoadState();
    console.log('New window Title: ',await newPage.title());//switch to child window
    await expect(newPage).toHaveTitle("SDET-QA Blog");

    //switch back to parent window and again switch to popup window
    const popupWindowBtn=page.getByText("Popup Windows");
   
    const [popupPage]=await Promise.all([
        context.waitForEvent('page'),
        popupWindowBtn.click(),
    ]);
    await popupPage.waitForLoadState();
    console.log('New Popup Window Title: ',await popupPage.title());
  //  await expect(newPage).toHaveTitle("Selenium");

    //Shows all open tabs
    console.log('No.of new windoe opens: ',context.pages().length);

});