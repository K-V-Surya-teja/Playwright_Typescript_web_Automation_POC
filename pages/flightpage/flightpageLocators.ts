import { Locator, Page } from '@playwright/test';

export class FlightPageLocators {

  readonly page : Page;
  readonly flightcard : Locator;
  readonly airline: Locator;
  readonly departure : Locator;
  readonly arrival : Locator;
  readonly duration : Locator;
  readonly fare : Locator;

  constructor(page: Page) {
    this.page = page;

    // Complete flight-details section
    this.flightcard = page.locator('#divLoadFltDetails');

    // Airline, such as IndiGo
    this.airline = this.flightcard.locator('span.u31');

    // The first .u36 is departure, the last is arrival
    const flightTimes = this.flightcard.locator('.u36');

    this.departure = flightTimes.first();
    this.arrival = flightTimes.last();

    // Duration, such as "02h 40m Total"
    this.duration = this.flightcard.locator('span.u32');

    // Grand total fare
    this.fare = page.locator('#spnGrndTotal');
  }
}