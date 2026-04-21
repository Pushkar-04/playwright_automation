import { BrowserContext, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage.js";

export class Home extends BasePage{

    readonly linkAdmin:Locator;
    readonly linkLeave:Locator;
    readonly linkTime: Locator;
    readonly header:Locator;
    readonly linkRecruitement:Locator;

    constructor(page:Page, context:BrowserContext){
        super(page,context);
        this.header = page.locator(".oxd-topbar-header-breadcrumb");
        this.linkAdmin = page.getByRole('link',{name:'Admin'});
        this.linkLeave = page.getByRole('link',{name:'Leave'});
        this.linkTime = page.getByRole('link',{name: 'Time'});
        this.linkRecruitement = this.page.getByRole('link',{name:'Recruitment'});
    }
}