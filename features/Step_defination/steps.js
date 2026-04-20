const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { POManager } = require('../../tests/POM/POManager');
const {setDefaultTimeout} = require('@cucumber/cucumber');
setDefaultTimeout(60000);

Given('the login to Ecommerce application with {string} and {string}', async function (username, password) {

  
  console.log("Launch Browser...")
  const browser = await chromium.launch();

  const context = await browser.newContext();
  console.log("Opening Page...")
  const page = await context.newPage();

  this.page = page;
  this.poManager = new POManager(page);

  this.loginPage = this.poManager.getLoginPage();

  await this.loginPage.goTo();
  
  await this.loginPage.validLogin(username, password);

  await this.page.waitForLoadState('networkidle');
  console.log("Valid login..")
  
});

When('Add {string} to cart', async function (productName) {
  this.dashboardPage = this.poManager.getDashboardPage();
  console.log(productName);
  console.log(productName.length)
  await this.dashboardPage.searchProductAddCart(productName);

  console.log("Product in Cart...")
  await this.page.waitForLoadState('networkidle')
  await this.dashboardPage.navigateToCart();
});

When('verify {string} is displayed in the cart', async function (productName) {

  this.cartPage = this.poManager.getCartPage();

  await this.cartPage.VerifyProductIsDisplayed(productName);
  this.orderId = await this.cartPage.Checkout(); // store orderId
});

Then('the verify order in present in the orderhistory page', async function () {

  await this.dashboardPage.navigateToOrders();

  this.paymentPage = this.poManager.getPaymentPage();

  await this.paymentPage.searchOrderAndSelect(this.orderId);

  const orderIdFromPage = await this.paymentPage.getOrderId();

  if (!this.orderId.includes(orderIdFromPage)) {
    throw new Error('Order not found');
  }
});