import { test,expect} from '../fixtures/pageFixtures'
import { isDatevalid } from '../utils/helperFunctions';
import flightData from '../test_data/flightData.json'
import {verifyTravelDetail} from '../utils/assertions'

test('Select From,To,Departure Date & Travellers',async({page, homepage})=>{  

    await page.goto('/');
    //selecting from
    await homepage.fillFrom(flightData.from);   
    //selecting to
    await homepage.fillTo(flightData.to); 
    //selecting Date
    isDatevalid(flightData.date);
    const formattedDate = await homepage.selectDate(flightData.date);
    //select no of passengers
    const totalTravellers = await homepage.selectTravellers(
        flightData.travellers.adults,
        flightData.travellers.children,
        flightData.travellers.infants
    );
    await verifyTravelDetail(homepage,formattedDate,totalTravellers)

})