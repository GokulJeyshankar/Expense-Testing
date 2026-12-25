# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Recipesubkit.spec.js >> Open YEN RECIPE 
- Location: tests\Recipesubkit.spec.js:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^Recipe$/ })
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: /^Recipe$/ }) with timeout 15000ms
  - waiting for getByRole('button', { name: /^Recipe$/ })
  - Target page, context or browser has been closed

```

```yaml
- button "Expand sidebar"
- img "YEN ERP"
- list:
  - button "Master Admin"
  - button "YEN Pos"
  - button "Whatsapp"
  - button "YEN Purchase"
  - button "YEN Inventory"
  - button "Inventory Control Tower"
  - button "YEN Recipe"
  - button "YEN Book"
  - button "YEN CRM"
  - button "YEN Reports"
  - button "YEN Approval"
- list:
  - button "Settings"
  - button "Display Settings"
- banner:
  - paragraph: YEN Purchase
  - img
  - paragraph: YEN RECIPE
  - paragraph: YEN ERP
  - button "Search modules, pages, fields, and records":
    - img
  - text: "Y"
  - button "Logout":
    - img
    - text: Logout
- paragraph: MODULE
- paragraph: YEN Purchase
- paragraph: Purchase management
- button "Expand purchase navigation"
- list:
  - button "Purchase Master"
  - button "Vendor"
  - button "Purchase Item"
  - button "Approval"
  - button "Purchase Order"
  - button "Service Order"
  - button "GRN Note"
  - button "AP Invoice"
- main
- region "Notifications Alt+T"
- alert
- tooltip "YEN Recipe"
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("Open YEN RECIPE ", async ({ page }) => {
  4  | 
  5  |     await page.goto("https://invoice.bestmummy.co.in/");
  6  | 
  7  |     await page.getByLabel("Email or Username").fill("gokul@vmasoft.in");
  8  |     await page.getByPlaceholder("Enter your password").fill("Gokul@123");
  9  | 
  10 |     await page.getByRole("button", { name: /sign in/i }).click();
  11 | 
  12 |     await expect(page).toHaveURL(/.*dashboard|.*home|.*invoice.*/i, { timeout: 15000 }).catch(() => {});
  13 | 
  14 |     await expect(page.getByRole("button", { name: "YEN Recipe" })).toBeVisible({ timeout: 15000 });
  15 | 
  16 |     const yenBtn = page.getByRole("button", { name: "YEN Recipe" });
  17 |     await yenBtn.highlight();
  18 |     await yenBtn.click();
  19 | 
  20 |     // Store Kitchen Master illa, Recipe button-a click pannanum
  21 |     const recipeBtn = page.getByRole("button", { name: /^Recipe$/ });
> 22 |     await expect(recipeBtn).toBeVisible({ timeout: 15000 });
     |                             ^ Error: expect(locator).toBeVisible() failed
  23 |     await recipeBtn.highlight();
  24 |     await recipeBtn.click();
  25 | 
  26 |     // YEN Recipe list page load aganum
  27 | 
  28 |     // Add New click panni Create page ku poga
  29 |     const addNewBtn = page.getByRole("button", { name: /Add New/i });
  30 |     await expect(addNewBtn).toBeVisible({ timeout: 15000 });
  31 |     await addNewBtn.scrollIntoViewIfNeeded();
  32 |     await addNewBtn.highlight();
  33 |     await addNewBtn.click();
  34 |     // list page la iruntha thirumba click - intermittent miss aguthu
  35 |     try {
  36 |       await expect(page.getByText("Create New Recipe")).toBeVisible({ timeout: 8000 });
  37 |     } catch {
  38 |       await addNewBtn.click();
  39 |       await expect(page.getByText("Create New Recipe")).toBeVisible({ timeout: 15000 });
  40 |     }
  41 | 
  42 |     // 1. Item Type = KIT - label illa, combobox first
  43 |     await page.getByRole("combobox").first().click();
  44 |     await page.getByRole("option", { name: /^KIT$/i }).click();
  45 | 
  46 |     // 1b. Item Name must - list romba perusu, type panni filter panni Enter
  47 |     const itemBox = page.getByRole("combobox", { name: "Item Name" });
  48 |     await itemBox.click();
  49 |     await itemBox.fill("BC BD CAKE - BC WHITE FOREST 1KG");
  50 |     await page.waitForTimeout(1000);
  51 |     // enable option iruntha click, illana Enter
  52 |     const enabledOpt = page.locator('li[role="option"]:not([aria-disabled="true"])').first();
  53 |     await expect(enabledOpt).toBeVisible({ timeout: 10000 });
  54 |     await enabledOpt.click();
  55 |     await page.waitForTimeout(1000);
  56 | 
  57 |     // 2. Total Kit Output Qty = 5
  58 |     await page.getByRole("textbox", { name: "Total Kit Output Qty" }).fill("5");
  59 | 
  60 |     // 3. Add Ingredient -> 1/2 KG CAKE BOX -> Kit Qty 10000
  61 |     await page.getByRole("button", { name: /Add Ingredient/i }).click();
  62 |     await page.getByRole("combobox", { name: "Search ingredients" }).fill("1/2 KG CAKE BOX");
  63 |     await page.getByRole("combobox", { name: "Search ingredients" }).press("Enter");
  64 |     // table row la Kit Qty textbox (peru illa) - first row textbox
  65 |     await page.locator('table tbody tr').first().getByRole("textbox").fill("10000");
  66 | 
  67 |     // 4. Add SubKit -> PANEER MASALA -> 500 grams - dialog open ayirukum
  68 |     await page.getByRole("button", { name: /Add SubKit/i }).click();
  69 |     const subkitBox = page.getByRole("combobox", { name: "Select SUBKIT Recipe" });
  70 |     await subkitBox.fill("PANEER MASALA");
  71 |     await expect(page.getByRole("option", { name: /PANEER MASALA/i })).toBeVisible({ timeout: 10000 });
  72 |     await subkitBox.press("ArrowDown");
  73 |     await subkitBox.press("Enter");
  74 |     await expect(subkitBox).toHaveValue(/PANEER MASALA/i, { timeout: 10000 });
  75 |     await page.getByRole("textbox", { name: "Required Qty (Grams)" }).fill("500");
  76 | 
  77 |     // 5. Apply - recipe select aana aprom enable aagum
  78 |     await expect(page.getByRole("button", { name: /^Apply$/ })).toBeEnabled({ timeout: 10000 });
  79 |     await page.getByRole("button", { name: /^Apply$/ }).click();
  80 | 
  81 |     // 6. Baking weight loss = 200
  82 |     await page.getByRole("textbox", { name: "Baking Weight Loss (g)" }).fill("200");
  83 | 
  84 |     // 7. Final Create
  85 |     const createBtn = page.getByRole("button", { name: /^Create$/ });
  86 |     await createBtn.highlight();
  87 |     await createBtn.click();
  88 | 
  89 | 
  90 | });
```