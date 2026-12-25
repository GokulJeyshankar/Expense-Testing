# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sample.spec.js >> Open YEN CRM 
- Location: tests\sample.spec.js:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('username or email')

```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e3]:
    - generic [ref=f1e4]:
      - generic [ref=f1e5]:
        - img "Vmasoft" [ref=f1e7]
        - heading "One ERP to run your entire distribution business" [level=1] [ref=f1e8]
        - paragraph [ref=f1e9]: Purchase, inventory, recipe kits, master data, CRM and reports — all connected, all in real time.
        - generic [ref=f1e10]:
          - generic [ref=f1e11]: Purchase
          - generic [ref=f1e17]: Inventory
          - generic [ref=f1e22]: Recipe Kit
          - generic [ref=f1e27]: Master Admin
          - generic [ref=f1e32]: Reports
          - generic [ref=f1e38]: Warehouse
          - generic [ref=f1e43]: CRM
      - generic [ref=f1e50]: © 2026 YenERP. All rights reserved.
    - generic [ref=f1e51]:
      - generic [ref=f1e52]:
        - heading "Welcome back" [level=1] [ref=f1e53]
        - paragraph [ref=f1e54]: Sign in to your YenERP workspace to continue.
      - generic [ref=f1e55]:
        - generic [ref=f1e56]:
          - generic [ref=f1e57]: Email or Username
          - textbox "Email or Username" [active] [ref=f1e58]:
            - /placeholder: you@gmail.com
        - generic [ref=f1e59]:
          - generic [ref=f1e60]: Password
          - generic [ref=f1e61]:
            - textbox "Password" [ref=f1e62]:
              - /placeholder: Enter your password
            - button "Show password" [ref=f1e63] [cursor=pointer]
        - generic [ref=f1e66]:
          - generic [ref=f1e67] [cursor=pointer]:
            - checkbox "Remember me" [ref=f1e68]
            - text: Remember me
          - button "Forgot password?" [ref=f1e69] [cursor=pointer]
        - button "Sign In" [ref=f1e70] [cursor=pointer]
      - generic [ref=f1e71]: OR
      - paragraph [ref=f1e72]:
        - text: Don't have an account?
        - button "Create Account" [ref=f1e73] [cursor=pointer]
      - paragraph [ref=f1e74]: Secured workspace · YenERP by Vmasoft
  - region "Notifications Alt+T"
  - alert [ref=f1e75]
```

# Test source

```ts
  1  | 
  2  | const { test, expect } = require('@playwright/test');
  3  | const { sign } = require('node:crypto');
  4  | test("Open YEN CRM ", async ({ page }) => {
  5  | 
  6  |     await page.goto("https://invoice.bestmummy.co.in/");
  7  |     await page.waitForTimeout(3000);
> 8  |     await page.getByLabel("username or email").fill("gokul@vmasoft.in ");
     |                                                ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  9  |     await page.waitForTimeout(3000);
  10 |     await page.getByPlaceholder("password").fill("Gokul@123");
  11 |     await page.getByRole("button", {name:/sign in/i}).click();
  12 |  
  13 |   
  14 | 
  15 |     });
  16 | 
```