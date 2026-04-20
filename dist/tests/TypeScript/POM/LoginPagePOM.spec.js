"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const test_base_1 = require("./Utils/test-base");
const POManager_1 = require("./POManager");
const TestData_json_1 = __importDefault(require("./Utils/TestData.json"));
for (const data of TestData_json_1.default) {
    (0, test_1.test)(`POM ${data.productName}`, (_a) => __awaiter(void 0, [_a], void 0, function* ({ page }) {
        const poManager = new POManager_1.POManager(page);
        //LoginPage
        const loginPage = poManager.getLoginPage();
        yield loginPage.goTo();
        yield loginPage.validLogin(data.username, data.password);
        //DashboardPage
        const dashboardPage = poManager.getDashboardPage();
        yield dashboardPage.searchProductAddCart(data.productName);
        yield dashboardPage.navigateToCart();
        //CartPage
        const cartPage = poManager.getCartPage();
        yield cartPage.VerifyProductIsDisplayed(data.productName);
        yield cartPage.Checkout();
        const orderPage = poManager.getOrderPage();
        yield orderPage.searchCountryNSelect("ind", "India");
        const orderId = yield orderPage.SubmitAndGetOrderId();
        console.log(orderId);
        yield dashboardPage.navigateToOrders();
        const paymentPage = poManager.getPaymentPage();
        yield paymentPage.searchOrderAndSelect(orderId);
        (0, test_1.expect)(orderId.includes(yield paymentPage.getOrderId())).toBeTruthy();
    }));
}
;
(0, test_base_1.customtest)(" test by fixture", (_a) => __awaiter(void 0, [_a], void 0, function* ({ page, testDataForOrder }) {
    const poManager = new POManager_1.POManager(page);
    //LoginPage
    const loginPage = poManager.getLoginPage();
    yield loginPage.goTo();
    yield loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
    //DashboardPage
    const dashboardPage = poManager.getDashboardPage();
    yield dashboardPage.searchProductAddCart(testDataForOrder.productName);
    yield dashboardPage.navigateToCart();
    //CartPage
    const cartPage = poManager.getCartPage();
    yield cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    yield cartPage.Checkout();
    const orderPage = poManager.getOrderPage();
    yield orderPage.searchCountryNSelect("ind", "India");
    const orderId = yield orderPage.SubmitAndGetOrderId();
    console.log(orderId);
    yield dashboardPage.navigateToOrders();
    const paymentPage = poManager.getPaymentPage();
    yield paymentPage.searchOrderAndSelect(orderId);
    (0, test_1.expect)(orderId.includes(yield paymentPage.getOrderId())).toBeTruthy();
}));
