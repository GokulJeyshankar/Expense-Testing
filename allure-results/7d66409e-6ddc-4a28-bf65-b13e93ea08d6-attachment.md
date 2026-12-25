# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sample.spec.js >> Open YEN CRM 
- Location: tests\sample.spec.js:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /sign in /i })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - img "Vmasoft" [ref=e7]
        - heading "One ERP to run your entire distribution business" [level=1] [ref=e8]
        - paragraph [ref=e9]: Purchase, inventory, recipe kits, master data, CRM and reports — all connected, all in real time.
        - generic [ref=e10]:
          - generic [ref=e11]: Purchase
          - generic [ref=e17]: Inventory
          - generic [ref=e22]: Recipe Kit
          - generic [ref=e27]: Master Admin
          - generic [ref=e32]: Reports
          - generic [ref=e38]: Warehouse
          - generic [ref=e43]: CRM
      - generic [ref=e50]: © 2026 YenERP. All rights reserved.
    - generic [ref=e51]:
      - generic [ref=e52]:
        - heading "Welcome back" [level=1] [ref=e53]
        - paragraph [ref=e54]: Sign in to your YenERP workspace to continue.
      - generic [ref=e55]:
        - generic [ref=e56]:
          - generic [ref=e57]: Email or Username
          - textbox "Email or Username" [ref=e58]:
            - /placeholder: you@gmail.com
            - text: gokul@vmasoft.in
        - generic [ref=e59]:
          - generic [ref=e60]: Password
          - generic [ref=e61]:
            - textbox "Password" [active] [ref=e62]:
              - /placeholder: Enter your password
              - text: Gokul@123
            - button "Show password" [ref=e63] [cursor=pointer]
        - generic [ref=e66]:
          - generic [ref=e67] [cursor=pointer]:
            - checkbox "Remember me" [ref=e68]
            - text: Remember me
          - button "Forgot password?" [ref=e69] [cursor=pointer]
        - button "Sign In" [ref=e70] [cursor=pointer]
      - generic [ref=e71]: OR
      - paragraph [ref=e72]:
        - text: Don't have an account?
        - button "Create Account" [ref=e73] [cursor=pointer]
      - paragraph [ref=e74]: Secured workspace · YenERP by Vmasoft
  - region "Notifications Alt+T"
  - alert [ref=e75]
```

# Test source

```ts
  1  | 
  2  | const { test, expect } = require('@playwright/test');
  3  | const { sign } = require('node:crypto');
  4  | const { get } = require('node:http');
  5  | test("Open YEN CRM ", async ({ page }) => {
  6  | 
  7  |     await page.goto("https://invoice.bestmummy.co.in/");
  8  |     await page.waitForTimeout(3000);
  9  |     await page.getByLabel("Email or username").fill("gokul@vmasoft.in");
  10 |     await page.waitForTimeout(3000);
  11 |     await page.getByPlaceholder("password").fill("Gokul@123");
> 12 |    await page.getByRole("button" , {name :/sign in /i}).click () ;
     |                                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  13 |    await expect(page.getByRole("button", {name: "YEN CRM"})).toBeVisible();
  14 |    const yenBtn = page. getByRole("button",{name : "YEN CRM"});
  15 |    await yenBtn.highlight();
  16 |    await yenBtn.click();
  17 |     await page.screenshot({
  18 |         path: 'homepage.png',
  19 |         fullPage: true
  20 |     });
  21 |  
  22 |   
  23 | 
  24 |     });
  25 | 
```