"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POManager = void 0;
const LoginPage_1 = require("./LoginPage");
const DashboardPage_1 = require("./DashboardPage");
const CartPage_1 = require("./CartPage");
const PaymentPage_1 = require("./PaymentPage");
const OrderPage_1 = require("./OrderPage");
class POManager {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage_1.LoginPage(page);
        this.dashboardPage = new DashboardPage_1.DashboardPage(page);
        this.cartPage = new CartPage_1.CartPage(page);
        this.PaymentPage = new PaymentPage_1.PaymentPage(page);
        this.OrderPage = new OrderPage_1.OrderPage(page);
    }
    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboardPage;
    }
    getCartPage() {
        return this.cartPage;
    }
    getPaymentPage() {
        return this.PaymentPage;
    }
    getOrderPage() {
        return this.OrderPage;
    }
}
exports.POManager = POManager;
//module.exports={POManager}
