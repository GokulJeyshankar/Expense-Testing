# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sample.spec.js >> Open YEN CRM
- Location: tests\sample.spec.js:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'YEN CRM' })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'YEN CRM' }) with timeout 20000ms
  - waiting for getByRole('button', { name: 'YEN CRM' })
  - Test timeout of 30000ms exceeded.

```

```yaml
- img "Vmasoft"
- heading "One ERP to run your entire distribution business" [level=1]
- paragraph: Purchase, inventory, recipe kits, master data, CRM and reports — all connected, all in real time.
- img
- text: Purchase
- img
- text: Inventory
- img
- text: Recipe Kit
- img
- text: Master Admin
- img
- text: Reports
- img
- text: Warehouse
- img
- text: CRM © 2026 YenERP. All rights reserved.
- heading "Welcome back" [level=1]
- paragraph: Sign in to your YenERP workspace to continue.
- text: Email or Username
- textbox "Email or Username":
  - /placeholder: you@gmail.com
  - text: gokul@vmasoft.in
- text: Password
- textbox "Password":
  - /placeholder: Enter your password
  - text: Gokul@123
- button "Show password":
  - img
- checkbox "Remember me"
- text: Remember me
- button "Forgot password?"
- button "Sign In"
- text: OR
- paragraph:
  - text: Don't have an account?
  - button "Create Account"
- paragraph: Secured workspace · YenERP by Vmasoft
- region "Notifications Alt+T"
- alert
```

# Test source

```ts
  1  | 
  2  | const { test, expect } = require('@playwright/test');
  3  | test("Open YEN CRM", async ({ page }) => {
  4  | 
  5  |     await page.goto("https://invoice.bestmummy.co.in/");
  6  |     await page.waitForTimeout(3000);
  7  |     await page.getByLabel("Email or username").fill("gokul@vmasoft.in");
  8  |     await page.waitForTimeout(3000);
  9  |     await page.getByPlaceholder("password").fill("Gokul@123");
  10 |     await page.waitForTimeout(3000);
  11 |    await page.getByRole("button" , {name :/sign in/i}).click ();
> 12 |    await expect(page.getByRole("button", {name: "YEN CRM"})).toBeVisible({ timeout: 20000 });
     |                                                              ^ Error: expect(locator).toBeVisible() failed
  13 |    const yenBtn = page.getByRole("button",{name : "YEN CRM"});
  14 |    await yenBtn.scrollIntoViewIfNeeded();
  15 |    await yenBtn.click();
  16 |     await page.screenshot({
  17 |         path: 'homepage.png',
  18 |         fullPage: true
  19 |     });
  20 |  
  21 |   
  22 | 
  23 |     });
  24 | 
```