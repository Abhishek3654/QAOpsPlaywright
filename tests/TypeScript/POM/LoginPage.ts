import{test, expect, Locator, Page} from '@playwright/test';

export class LoginPage{
    page:Page;
    signInBtn:Locator;
    userName:Locator;
    password:Locator;


    constructor(page:Page)
    {
        this.page=page;
        this.signInBtn = page.locator("#login"); 
        this.userName  = page.locator("#userEmail");
        this.password  = page.locator("#userPassword");
    }

    async goTo()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(username:string, password:string)
    {
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.signInBtn.click();    
    }

}
    //module.exports={LoginPage}
