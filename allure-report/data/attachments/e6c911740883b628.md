# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: yenCrmOrder.spec.js >> YEN CRM - Create Whole Sale Order
- Location: tests\yenCrmOrder.spec.js:3:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Create Order' }).first()
    - locator resolved to <button type="button" aria-label="Create Order" class="crm-takeaway-icon-action crm-takeaway-icon-action--create">…</button>

```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | test("YEN CRM - Create Whole Sale Order", async ({ page }) => {
  4   |   test.setTimeout(180000);
  5   | 
  6   |   // ---------- 1. LOGIN ----------
  7   |   await page.goto("https://invoice.bestmummy.co.in/");
  8   | 
  9   |   await page.getByLabel("Email or Username").fill("gokul@vmasoft.in");
  10  |   await page.getByPlaceholder("Enter your password").fill("Gokul@123");
  11  | 
  12  |   // Login click - app popup new window-la open pannalam, same tab-la pogalam
  13  |   const popupPromise = page.context().waitForEvent("page", { timeout: 25000 }).catch(() => null);
  14  | 
  15  |   // Login API 403 "already logged in" na clear message
  16  |   const loginErrorPromise = page.waitForResponse(
  17  |     (res) => /login/i.test(res.url()) && res.request().method() !== "GET",
  18  |     { timeout: 20000 }).catch(() => null);
  19  | 
  20  |   await page.getByRole("button", { name: /sign in/i }).click();
  21  | 
  22  |   const loginRes = await loginErrorPromise;
  23  |   if (loginRes && loginRes.status() === 403) {
  24  |     const apiBody = await loginRes.text().catch(() => "");  
  25  |     if (/already logged in/i.test(apiBody)) {
  26  |       throw new Error(
  27  |         "Ungal account veru browser-la already login-aagirukku. " +
  28  |         "Andha browser-la logout pannunga, aprom test run pannunga.");
  29  |     }
  30  |   }
  31  | 
  32  |   // Same tab-la sidebar varutha illa popup-vandhucha nu race
  33  |   const app = await Promise.race([
  34  |     page.getByRole("button", { name: "YEN CRM" })
  35  |       .waitFor({ state: "visible", timeout: 25000 })
  36  |       .then(() => page),
  37  |     popupPromise,
  38  |   ]).then((r) => r ?? page);
  39  | 
  40  |   if (app.isClosed()) {
  41  |     throw new Error("Login failed - page closed and no popup opened.");
  42  |   }
  43  |   await expect(app.getByRole("button", { name: "YEN CRM" })).toBeVisible({ timeout: 15000 });
  44  | 
  45  |   // ---------- 2. YEN CRM click ----------
  46  |   const crmBtn = app.getByRole("button", { name: "YEN CRM" });
  47  |   await crmBtn.click();
  48  | 
  49  |   // ---------- 3. Whole Sale Management click ----------
  50  |   const wsmBtn = app.getByRole("button", { name: /Whole Sale Management/i });
  51  |   await expect(wsmBtn).toBeVisible({ timeout: 15000 });
  52  |   await wsmBtn.click();
  53  | 
  54  |   // ---------- 4. Create Order click ----------
  55  |   // Ippol "New Order" form directly open aagum (heading than, button illa)
  56  |   const createOrderBtn = app.getByRole("button", { name: "Create Order" }).first();
  57  |   await expect(createOrderBtn).toBeVisible({ timeout: 15000 });
> 58  |   await createOrderBtn.click();
      |                        ^ Error: locator.click: Target page, context or browser has been closed
  59  | 
  60  |   // Form open aachu nu wait - Customer Name search box visible aagum
  61  |   await expect(app.getByRole("textbox", { name: "Search customer..." })).toBeVisible({ timeout: 15000 });
  62  | 
  63  |   // ---------- 5. Customer Name - Deepak select ----------
  64  |   // Customer search box-la deepak type panni filter, aprom option click
  65  |   const custBox = app.getByRole("textbox", { name: "Search customer..." });
  66  |   await custBox.click();
  67  |   await custBox.fill("deepak");
  68  |   await app.waitForTimeout(1500);
  69  |   const deepakOpt = app.getByRole("option").filter({ hasText: /deepak/i }).first();
  70  |   await expect(deepakOpt).toBeVisible({ timeout: 10000 });
  71  |   await deepakOpt.click();
  72  | 
  73  |   // ---------- 6. Item 1 select (search item -> any 1 item click) ----------
  74  |   const itemBox1 = app.getByRole("textbox", { name: "Search items..." });
  75  |   await itemBox1.click();
  76  |   await app.waitForTimeout(1500);
  77  |   const itemOpt1 = app.locator('[role="option"]:visible').first();
  78  |   await expect(itemOpt1).toBeVisible({ timeout: 10000 });
  79  |   await itemOpt1.click();
  80  | 
  81  |   // ---------- 7. Item 2 select (rendaavathu item) ----------
  82  |   const itemBox2 = app.getByRole("textbox", { name: "Search items..." });
  83  |   await itemBox2.click();
  84  |   await app.waitForTimeout(1500);
  85  |   const itemOpt2 = app.locator('[role="option"]:visible').nth(1);
  86  |   await expect(itemOpt2).toBeVisible({ timeout: 10000 });
  87  |   await itemOpt2.click();
  88  | 
  89  |   // ---------- 8. Disc % - ovvoru item row-la spinbuttons: Qty, Disc%, Disc₹ ----------
  90  |   // First item row-la Disc% (spinbutton nth(1)) fill
  91  |   const discBox = app.getByRole("spinbutton").nth(1);
  92  |   await discBox.fill("10");
  93  | 
  94  |   // ---------- 9. Order Remark - "good" ----------
  95  |   // Modal scope - New Order form crm-takeaway-modal class-la irukku
  96  |   const modal = app.locator(".crm-takeaway-modal");
  97  |   await modal.getByRole("textbox", { name: "Order Remark *" }).fill("good");
  98  |   await app.screenshot({ path: "test-results/step-remark.png" });
  99  | 
  100 |   // ---------- 10. Location (optional) - any oru location select ----------
  101 |   // Page filter-la kooda "Select Location" irukkaathala modal scope pannanum
  102 |   const locBox = modal.getByRole("combobox", { name: "Select Location" }).first();
  103 |   await locBox.click();
  104 |   await app.waitForTimeout(1000);
  105 |   const locOpt = app.locator('[role="option"]:visible').first();
  106 |   await expect(locOpt).toBeVisible({ timeout: 10000 });
  107 |   await locOpt.click();
  108 |   await app.screenshot({ path: "test-results/step-location.png" });
  109 | 
  110 |   // ---------- 11. Employee (optional) - any oru name select ----------
  111 |   const empBox = modal.getByRole("combobox", { name: "Select Employee" }).first();
  112 |   await empBox.click();
  113 |   await app.waitForTimeout(1000);
  114 |   const empOpt = app.locator('[role="option"]:visible').first();
  115 |   await expect(empOpt).toBeVisible({ timeout: 10000 });
  116 |   await empOpt.click();
  117 |   await app.screenshot({ path: "test-results/step-employee.png" });
  118 | 
  119 |   // ---------- 12. Custom Charge - + Add ----------
  120 |   const addBtn = modal.getByRole("button", { name: "+ Add" });
  121 |   await addBtn.click();
  122 | 
  123 |   // ---------- 13. Amount 10, Remark 10 ----------
  124 |   // Amount spinbutton (last spinbutton - items spinbutton-ku aprom)
  125 |   const amountBox = modal.getByRole("spinbutton").last();
  126 |   await amountBox.fill("10");
  127 |   // Remark - placeholder "Enter remarks..."
  128 |   await modal.getByPlaceholder(/Enter remarks/i).fill("10");
  129 | 
  130 |   // ---------- 14. Create Order ----------
  131 |   const finalBtn = modal.getByRole("button", { name: "Create Order" });
  132 |   await expect(finalBtn).toBeEnabled({ timeout: 10000 });
  133 |   await finalBtn.click();
  134 | 
  135 | 
  136 |   // ---------- 15. Order create aachu - screenshot edukkurom ----------
  137 |   // Step 2: Page load aagura varaikkum wait pannuvom
  138 |   await app.waitForLoadState('domcontentloaded');
  139 | 
  140 |   // Step 3: Screenshot edukkurom
  141 |   await app.screenshot({
  142 |     path: 'homepage.png',
  143 |     fullPage: true
  144 |   });
  145 | 
  146 |   // Step 4: Screenshot confirm console-la print pannuvom
  147 |   console.log('Screenshot captured successfully');
  148 |   console.log("ORDER CREATED SUCCESSFULLY");
  149 | });
  150 | 
  151 | 
```