import { BusPageLocators } from "./busPageLocators";

export class BusPage extends BusPageLocators{

    async fillFrom(city : string){
        await this.from.click();
        await this.from.fill(city);
        await this.fromSuggestion(city).click();
    }

    async fillTo(city : string){
        await this.to.click();
        await this.to.fill(city);
        await this.toSuggestion(city).click();
    }

    async enterDate(day : string){
        await this.date.click();
        await this.dateSelect(day).click()
    }
}