import { Locator, Page, chromium, firefox, webkit } from "@playwright/test";

export class Loginpage{

    readonly page : Page;
    readonly customerlogin : Locator;
    readonly closeLoginbtn : Locator;
    readonly loginclick : Locator;

    constructor(page: Page,){
        this.page = page;
        this.loginclick = page.locator('a').filter({ hasText: 'Login or Signup' })
        this.customerlogin = page.locator('a').filter({ hasText: 'Customer Login Login & check' })
        this.closeLoginbtn = page.locator('._crosslog').first()
    }

}