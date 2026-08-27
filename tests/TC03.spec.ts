import { test } from '../fixtures/pageFixtures'
import { verifyTravelDetail, verifyAppliedFilters } from '../utils/assertions';

test('Search flights and apply Airline & Non-stop filters',async({page,homepage,searchpage})=>{  
    
    await page.goto('/');
    const {formattedDate,totalTravellers} = await homepage.enterDetails();
    //assertion
    await verifyTravelDetail(homepage,formattedDate,totalTravellers)
    //clicking on search
    await homepage.search.click();
    //selecting filters non-stop and indigo
    await searchpage.applyFilters();
    //asserting applied filters
    await verifyAppliedFilters(searchpage)
    
})