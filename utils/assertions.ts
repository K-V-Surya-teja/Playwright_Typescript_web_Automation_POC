import { expect } from '@playwright/test';
import { Homepage } from "../pages/homepage/homepage";
import flightData from '../test_data/flightData.json'
import { Search } from '../pages/searchpage/searchpage';

export async function verifyTravelDetail(homepage : Homepage, formattedDate : string, totalTravellers: number){
    await expect(homepage.from).toHaveValue(flightData.from);
    await expect(homepage.toassert).toHaveValue(flightData.to);
    await expect(homepage.dateassert).toHaveValue(formattedDate);
    await expect(homepage.travellers).toContainText(String(totalTravellers));
}

type FlightDetails = {
  airline: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  fare: string;
};

export async function verifyFightDetails(sPflightDetails : FlightDetails,flightDetails : FlightDetails){
    expect(sPflightDetails.airline).toBe(flightDetails.airline)
    expect(sPflightDetails.departureTime).toBe(flightDetails.departureTime)
    expect(sPflightDetails.arrivalTime).toBe(flightDetails.arrivalTime)  
    expect(sPflightDetails.duration).toBe(flightDetails.duration)
    expect(sPflightDetails.fare).toBe(flightDetails.fare)
}

export async function verifyAppliedFilters(searchpage:Search){
    await expect(searchpage.nonstopcheck.nth(1)).toBeChecked();
    await expect(searchpage.indigocheck.nth(1)).toBeChecked();
}