import{ type Page , type Locator} from '@playwright/test';

import { LoginPage } from "./LoginPage";
import { DashboardPage } from "./DashboardPage";
import{ CartPage }from "./CartPage";
import{ PaymentPage }from "./PaymentPage";
import{OrderPage} from './OrderPage';


export class POManager{
        page:Page;
        loginPage:LoginPage;
        dashboardPage:DashboardPage;
        cartPage:CartPage;
        PaymentPage:PaymentPage;
        OrderPage:OrderPage;

    constructor(page:Page)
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
//module.exports={POManager}