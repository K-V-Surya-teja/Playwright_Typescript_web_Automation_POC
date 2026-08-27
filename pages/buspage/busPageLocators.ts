import { Locator, Page } from "@playwright/test";

export class BusPageLocators{

    readonly page : Page;
    readonly buspage : Locator;
    readonly from : Locator;
    readonly fromSuggestion :(city : string)=> Locator;
    readonly to : Locator;
    readonly toSuggestion: (city:string)=> Locator;
    readonly date : Locator;
    readonly dateSelect : (day : string)=> Locator;
    readonly search : Locator;

    constructor(page:Page){
        this.page = page
        this.buspage = page.locator('#homepagemenuUL').getByRole('link', { name: 'Bus' });
        this.from = page.getByRole('textbox', { name: 'From' });
        this.fromSuggestion = (city)=> page.locator('#one-way').getByText(city, { exact: true })
        this.to = page.getByRole('textbox', { name: 'To' });
        this.toSuggestion = (city)=>page.locator('#desNav').getByText(city, { exact: true });
        this.date = page.getByRole('textbox', { name: 'Date' });
        this.dateSelect = (day)=>page.getByRole('link', { name: day })
        this.search = page.getByRole('button', { name: 'Search' })
    }
}