import { Locator, Page } from "@playwright/test";
import { formatDate, isDatevalid, selectMutipletimes } from "../../utils/helperFunctions";
import flightData from '../../test_data/flightData.json'
import { verifyTravelDetail } from "../../utils/assertions";
import { HomePageLocators } from "./homepageLocators";

export class Homepage extends HomePageLocators{

    async fillFrom(city : string){
        await this.from.click();
        await this.fromTextbox.pressSequentially(city);
        try{
            await this.city(city).first().click();
        }catch{ 
            await this.city(city).first().click();}
    }
    
    async fillTo(city: string){
        await this.to.click();
        await this.toTextbox.pressSequentially(city);
        await this.toCity(city).first().click();
        if(!this.closeCal){
            await this.toCity(city).first().click();
        }
    }

    async selectDate(date : string){
        
        await this.closeCal.click();
        await this.dateassert.click();
        const [, month,year] = date.split(' ');
        const shortmonth = month.substring(0,3).toUpperCase();
        const reqMonthYear = shortmonth+' '+year;
        while(!(await this.calender.innerText()).includes(reqMonthYear)){
            
            if (await this.nextMonth.isDisabled()) 
                {throw new Error(`Cannot navigate to ${reqMonthYear}`); 
            }
            await this.nextMonth.click();
        }
        const finaldate  =  formatDate(date)
        await this.dateToSelect(finaldate).click()
        return finaldate;
    }

    async selectTravellers(adults:number,children:number,infants:number){

        await this.travellers.click();
        await selectMutipletimes(this.selectadults,adults -1)
        await selectMutipletimes(this.selectchildren,children)
        await selectMutipletimes(this.selectinfants,infants)
        await this.done.click();
        const totalTravellers = adults+children+infants
        return totalTravellers;
    }

    async enterDetails(){
        await this.fillFrom(flightData.from);   
        //selecting to
        await this.fillTo(flightData.to); 
        //selecting Date
        isDatevalid(flightData.date);
        const formattedDate = await this.selectDate(flightData.date);
        //select no of passengers
        const totalTravellers = await this.selectTravellers(
            flightData.travellers.adults,
            flightData.travellers.children,
            flightData.travellers.infants
        );
        return {formattedDate, totalTravellers}
    }
}