const { DashboardPage } = require("./DashboardPage");
const { LoginPage } = require("./LoginPage");
const { CartPage } = require("./CartPage");
const { PaymentPage } = require("./PaymentPage");
const {OrderPage}= require('./OrderPage');


class POManager{

    constructor(page)
    {
        this.page=page;
        this.loginPage=new LoginPage(page);
        this.dashboardPage=new DashboardPage(page);
        this.cartPage=new CartPage(page);
        this.PaymentPage=new PaymentPage(page);
        this.OrderPage=new OrderPage(page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getDashboardPage()
    {
        return this.dashboardPage;
    }

    getCartPage()
    {
        return this.cartPage;
    }
    getPaymentPage()
    {
        return this.PaymentPage;
    }

    getOrderPage()
    {
        return this.OrderPage;
    }
}
module.exports={POManager}