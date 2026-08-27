import { test,expect} from '../fixtures/pageFixtures'
import {openCurrentUrlInNewTab} from '../utils/helperFunctions'
import { Flightpage } from '../pages/flightpage/flightpage';
import { verifyAppliedFilters, verifyFightDetails, verifyTravelDetail } from '../utils/assertions';

test.describe("validating Flight Details",() =>{
    
    test.describe.configure({timeout:120000})
    
    test.beforeEach(async ({page})=>{
        await page.goto('/')
    })

    test.afterEach(async({page},testInfo)=>{
        if(testInfo.status !== testInfo.expectedStatus){
            await testInfo.attach('Failure Screenshot',{
                body: await page.screenshot({fullPage:true}),
                contentType: 'image/png'
            })
        }
    })

    test('Open flight in a new tab and validate Fare, Airline & Duration',async({page,homepage,searchpage})=>{  
        
        //entering Details
        const {formattedDate,totalTravellers}= await homepage.enterDetails();

        //asserting entered details
        await verifyTravelDetail(homepage,formattedDate,totalTravellers)

        //click on search
        await homepage.search.click();
        await expect(searchpage.flightcard).toBeVisible({timeout: 60_000});

        //selecting filters non-stop and indigo
        await searchpage.applyFilters();
        //asserting applied filters
        await verifyAppliedFilters(searchpage)

        //getting flight details to validate from search page
        const searchFlightDetails = await searchpage.getSpFlightDetails()
        await searchpage.openbookFlight()

        //opening current url in  newtab
        const newTab = await openCurrentUrlInNewTab(page);
        const newflightpage = new Flightpage(newTab)

        //getting flight details after opening a Flight in new tab
        const bookingFlightDetails = await newflightpage.getFlightDetails()

        /*validating flight details like
        Airline company, flight number, departure time, arrival time, duration and Fare*/
        await verifyFightDetails(searchFlightDetails,bookingFlightDetails)
    
    })

    test('Capture screenshots and generate reports',async ({ page, homepage, searchpage }, testInfo) => {

        //entering Details
        const {formattedDate,totalTravellers}= await homepage.enterDetails();
        
        //asserting entered details
        await verifyTravelDetail(homepage,formattedDate,totalTravellers)

        // Homepage screenshot attached to HTML report
        await testInfo.attach('Selected flight search details', {
            body: await page.screenshot({ fullPage: true }),
            contentType: 'image/png'
        });

        //click on search
        await homepage.search.click();
        await expect(searchpage.flightcard).toBeVisible({timeout: 60_000});
        
        //selecting filters non-stop and indigo
        await searchpage.applyFilters();
        //asserting applied filters
        await verifyAppliedFilters(searchpage)

        // Filtered results screenshot
        await testInfo.attach('Filtered flight results', {
            body: await page.screenshot({ fullPage: true }),
            contentType: 'image/png'
        });

        //getting flight details to validate from search page
        const searchFlightDetails = await searchpage.getSpFlightDetails()
        await searchpage.openbookFlight()

        //opening current url in  newtab
        const newTab = await openCurrentUrlInNewTab(page);
        const newflightpage = new Flightpage(newTab)

        //getting flight details after opening a Flight in new tab
        const bookingFlightDetails = await newflightpage.getFlightDetails()


        // New-tab booking screenshot
        await testInfo.attach('Booking page in new tab', {
        body: await newTab.screenshot({ fullPage: true }),
        contentType: 'image/png'});
        
        //validate flight details
        await verifyFightDetails(searchFlightDetails,bookingFlightDetails);

    }
    );
})