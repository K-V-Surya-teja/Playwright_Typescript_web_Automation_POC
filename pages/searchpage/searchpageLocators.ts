import { Locator, Page } from "@playwright/test";

export class SearchPageLocators{
    
    readonly page : Page;
    readonly nonstopcheck : Locator;
    readonly indigocheck : Locator;
    readonly flightcard : Locator;
    readonly airlineFLightnum : Locator;
    readonly departureTime : Locator;
    readonly arrivalTime : Locator;
    readonly duration : Locator;
    readonly fare    : Locator;
    readonly bookNow : Locator;
    readonly bookingLink : Locator;
    readonly saverCard : Locator;
    readonly saverBookNow : Locator;

    constructor(page: Page){
        
        this.page = page
        // this.nonstopcheck = page.locator('#liNonStps_1')
        this.nonstopcheck = page.getByText('Non-stop')
        this.indigocheck = page.getByText('IndiGo')
        this.flightcard =  page.locator('.nw_listing_bx').first()
        this.airlineFLightnum = this.flightcard.locator('.air_nmm')
        this.departureTime = this.flightcard.locator('h4').nth(0)
        this.arrivalTime = this.flightcard.locator('h4').nth(1)
        this.duration = this.flightcard.locator('p.ft_13');
        this.fare = this.flightcard.locator('h4[id^="spnPrice"]')
        this.bookNow = this.flightcard.getByRole('button', { name: 'Book Now' })
        this.bookingLink = this.page.getByText('Book Now').nth(0)
        this.saverCard = this.page.locator('label').filter(
            {has: this.page.getByText('Saver') });
        this.saverBookNow = this.saverCard.getByText(' Book Now ').nth(1);

    }
}