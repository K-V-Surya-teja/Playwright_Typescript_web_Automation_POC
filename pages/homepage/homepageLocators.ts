import { Locator, Page } from "@playwright/test";


export class HomePageLocators {

    readonly page : Page;
    readonly from : Locator;
    readonly fromTextbox : Locator
    readonly city: (city: string) => Locator;
    readonly to : Locator;
    readonly toTextbox : Locator
    readonly toCity : (city : string)=> Locator;
    readonly dateToSelect : (date : string)=> Locator;
    readonly nextMonth : Locator;
    readonly calender : Locator;
    readonly travellers: Locator;
    readonly selectadults : Locator;
    readonly selectchildren : Locator
    readonly selectinfants : Locator;
    readonly search : Locator;
    readonly done : Locator;
    readonly toassert : Locator;
    readonly dateassert : Locator;
    readonly closeCal : Locator;

    constructor(page:Page){
        
        this.page = page
        this.from = page.getByRole('textbox', { name: 'From' });
        this.fromTextbox = page.locator('#a_FromSector_show');
        this.city = (city: string) =>page.getByText(city);
        this.to = page.locator('#a_Editbox13_show');
        this.toassert = page.getByRole('textbox', { name: 'To' })
        this.toTextbox = page.locator('#a_Editbox13_show');
        this.toCity =(city: string)=> page.locator('#toautoFill').getByText(city)
        this.dateToSelect = (date : string)=> page.locator(`//span[@id="${date}"]`)
        this.nextMonth = page.locator('.month-sec>.month3')
        this.calender = page.locator('#dvcalendar')
        this.dateassert = page.getByRole('textbox', { name: 'Departure' });
        this.travellers = page.locator('#ptravlrNo')
        this.selectadults = page.getByRole('button', { name: '+' }).first()
        this.selectchildren = page.getByRole('button', { name: '+' }).nth(1)
        this.selectinfants = page.getByRole('button', { name: '+' }).nth(2)
        this.done = page.getByRole('link', { name: 'Done' })
        this.search =  page.getByRole('button', { name: 'Search' })
        this.closeCal = page.getByText('Aug 2026', { exact: true })
    }
    
}