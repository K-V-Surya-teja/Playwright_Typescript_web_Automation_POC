import { expect, Locator, Page } from "@playwright/test";
import { SearchPageLocators } from "./searchpageLocators";

export class Search extends SearchPageLocators{

    async getSpFlightDetails(){ 

        //airline name and flight number
        const airlineadetails = await this.airlineFLightnum.innerText()
        const [airline, flightNum] = airlineadetails.split('\n')
        //departure time
        const departureTime =  (await this.departureTime.innerText()).trim()
        //arrival time
        const arrivalTime =  (await this.arrivalTime.innerText()).trim()
        //duration 
        const duration = (await this.duration.innerText()).trim()
        //fare 
        const fare  = (await this.fare.innerText()).slice(1).trim()

        return {airline,departureTime,arrivalTime,duration,fare}
    }
    
    async openbookFlight(){

        // First Book Now on the selected flight card
        await this.bookNow.click();
        // second Book now on saver card
        await this.saverBookNow.click();
        // Wait for booking page
        // await expect(this.page.locator('.flightcardnw').first()).toBeVisible();

    }

    async applyFilters(){

        await this.nonstopcheck.first().check();
        await this.indigocheck.first().check();

    }
            
}