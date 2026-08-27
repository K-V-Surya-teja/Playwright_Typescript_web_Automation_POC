import {test} from '../fixtures/pageFixtures'


test('close login popup', async ({ page, loginpage }) => {
      
    await page.goto('/');
    await loginpage.loginclick.click();
    await loginpage.customerlogin.click();
    await loginpage.closeLoginbtn.click();

});