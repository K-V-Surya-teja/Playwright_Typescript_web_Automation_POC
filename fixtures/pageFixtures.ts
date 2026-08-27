import { test as base, expect } from '@playwright/test'
import { Homepage } from '../pages/homepage/homepage'
import { Search } from '../pages/searchpage/searchpage'
import { Loginpage } from '../pages/loginpage'
import { Flightpage } from '../pages/flightpage/flightpage'

export const test = base.extend<{
    homepage : Homepage
    searchpage : Search
    loginpage: Loginpage
    flightpage : Flightpage
}>({ 
    homepage: async({page},use)=>{
        await use(new Homepage(page))
    },
    searchpage: async({page},use)=>{
        await use( new Search(page));
        
    },
    loginpage: async({page},use)=>{
        await use(new Loginpage(page))
        
    },
    flightpage: async({page}, use)=>{
        await use(new Flightpage(page))   
    }
})

export {expect}