
const { test, expect } = require('@playwright/test');

test('Take website screenshot', async ({ page }) => {

    // Step 1: Website open pannuvom
    await page.goto('https://invoice.bestmummy.co.in/');
      await page.getByLabel("Email or username ").fill("gokul");
      await page.getByPlaceholder("Enter your password").fill("Gokul@");
  
   
    // Step 2: Page load aagura varaikkum wait pannuvom
    await page.waitForLoadState('domcontentloaded');

    // Step 3: Screenshot edukkurom
    await page.screenshot({
        path: 'homepage.png',
        fullPage: true
    });

    // Step 4: Page title console-la print pannuvom
    console.log('Screenshot captured successfully');


});
