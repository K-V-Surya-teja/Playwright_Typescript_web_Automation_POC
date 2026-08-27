import { Locator, Page} from '@playwright/test'

export async  function  openCurrentUrlInNewTab (page:Page){    
    const current_url =  page.url()
    const newpagepromise = page.waitForEvent('popup')
    await page.evaluate((url)=>{
        window.open(url)
    },current_url)
    const newpage = await newpagepromise;
    return newpage
}

export function isDatevalid(date : string){
    let convertedDate  = new Date(date);
    let finalDate = convertedDate.setHours(0,0,0,0);
    let today = new Date();
    let finalToday = today.setHours(0,0,0,0)
    if(finalDate<finalToday){
        throw new Error('Cannot book for past date, select present or future date')
    }
}

export function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-GB');
}

export async function selectMutipletimes(locator: Locator, times: number, ){
    for(let i = 0; i < times;i++){
        await locator.click();
    }
}