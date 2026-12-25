
const { test, expect } = require('@playwright/test');
test("Open YEN CRM", async ({ page }) => {

    await page.goto("https://invoice.bestmummy.co.in/");
    await page.waitForTimeout(3000);
    await page.getByLabel("Email or username").fill("gokul@vmasoft.in");
    await page.waitForTimeout(3000);
    await page.getByPlaceholder("password").fill("Gokul@123");
    await page.waitForTimeout(3000);
   await page.getByRole("button" , {name :/sign in/i}).click ();
   await expect(page.getByRole("button", {name: "YEN CRM"})).toBeVisible({ timeout: 20000 });
   const yenBtn = page.getByRole("button",{name : "YEN CRM"});
   await yenBtn.scrollIntoViewIfNeeded();
   await yenBtn.click();
    await page.screenshot({
        path: 'homepage.png',
        fullPage: true
    });
 
  

    });
