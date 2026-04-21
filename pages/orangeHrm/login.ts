import type { BrowserContext, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage.js";

export class Login extends BasePage{

    protected userName:Locator;
    protected password:Locator;
    protected loginButton:Locator;

    constructor(page:Page, context: BrowserContext){
        super(page, context);
        this.userName = page.getByPlaceholder("Username");
        this.password = page.locator("input[placeholder='Password']");
        this.loginButton = page.getByRole('button', { name: 'Login'});
    }

    async loginWithCredential(username:string,password:string){
        await this.type(this.userName,username);
        await this.type(this.password,password);
        await this.click(this.loginButton);
    }

}