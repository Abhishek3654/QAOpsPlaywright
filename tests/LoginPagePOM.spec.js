const { test, expect } = require('@playwright/test');
const{customtest}= require('./Utils/test-base');
const {POManager} =require('./POM/POManager');
const dataset= JSON.parse(JSON.stringify(require('./Utils/TestData.json')));

for(const data of dataset )
{
test(`POM ${data.productName}`, async ({ page }) => {

    const poManager = new POManager(page);          
     
    //LoginPage
    const loginPage=poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);

    //DashboardPage
    const dashboardPage=poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    //CartPage
     const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

     const orderPage = poManager.getOrderPage();
    await orderPage.searchCountryNSelect("ind","India");
    const orderId = await orderPage.SubmitAndGetOrderId();
    console.log(orderId);

    
       await dashboardPage.navigateToOrders();
       const paymentPage = poManager.getPaymentPage();
       await paymentPage.searchOrderAndSelect(orderId);
       expect(orderId.includes(await paymentPage.getOrderId())).toBeTruthy();

})
};

customtest(" test by fixture", async ({ page, testDataForOrder }) => {

    const poManager = new POManager(page);          
     
    //LoginPage
    const loginPage=poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);

    //DashboardPage
    const dashboardPage=poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    //CartPage
     const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

     const orderPage = poManager.getOrderPage();
    await orderPage.searchCountryNSelect("ind","India");
    const orderId = await orderPage.SubmitAndGetOrderId();
    console.log(orderId);

    
       await dashboardPage.navigateToOrders();
       const paymentPage = poManager.getPaymentPage();
       await paymentPage.searchOrderAndSelect(orderId);
       expect(orderId.includes(await paymentPage.getOrderId())).toBeTruthy();

})