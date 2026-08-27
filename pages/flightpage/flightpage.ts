import { FlightPageLocators } from './flightpageLocators';

export class Flightpage extends FlightPageLocators {

    async getFlightDetails() {

        const airline = (await this.airline.innerText()).trim();
        const departureTime = (await this.departure.innerText()).trim();
        const arrivalTime = (await this.arrival.innerText()).trim();
        const duration = (await this.duration.innerText()).replace('Total', '').trim();
        const fare = (await this.fare.innerText()).replace('₹', '').trim();
        return {airline,departureTime,arrivalTime,duration,fare};
        
    }
}