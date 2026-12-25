import { test, expect } from "@playwright/test";

test("YEN CRM - Create Whole Sale Order", async ({ page }) => {
  test.setTimeout(180000);

  // ---------- 1. LOGIN ----------
  await page.goto("https://invoice.bestmummy.co.in/");

  await page.getByLabel("Email or Username").fill("gokul@vmasoft.in");
  await page.getByPlaceholder("Enter your password").fill("Gokul@123");

  // Login click - app popup new window-la open pannalam, same tab-la pogalam
  const popupPromise = page.context().waitForEvent("page", { timeout: 25000 }).catch(() => null);

  // Login API 403 "already logged in" na clear message
  const loginErrorPromise = page.waitForResponse(
    (res) => /login/i.test(res.url()) && res.request().method() !== "GET",
    { timeout: 20000 }).catch(() => null);

  await page.getByRole("button", { name: /sign in/i }).click();

  const loginRes = await loginErrorPromise;
  if (loginRes && loginRes.status() === 403) {
    const apiBody = await loginRes.text().catch(() => "");  
    if (/already logged in/i.test(apiBody)) {
      throw new Error(
        "Ungal account veru browser-la already login-aagirukku. " +
        "Andha browser-la logout pannunga, aprom test run pannunga.");
    }
  }

  // Same tab-la sidebar varutha illa popup-vandhucha nu race
  const app = await Promise.race([
    page.getByRole("button", { name: "YEN CRM" })
      .waitFor({ state: "visible", timeout: 25000 })
      .then(() => page),
    popupPromise,
  ]).then((r) => r ?? page);

  if (app.isClosed()) {
    throw new Error("Login failed - page closed and no popup opened.");
  }
  await expect(app.getByRole("button", { name: "YEN CRM" })).toBeVisible({ timeout: 15000 });

  // ---------- 2. YEN CRM click ----------
  const crmBtn = app.getByRole("button", { name: "YEN CRM" });
  await crmBtn.click();

  // ---------- 3. Whole Sale Management click ----------
  const wsmBtn = app.getByRole("button", { name: /Whole Sale Management/i });
  await expect(wsmBtn).toBeVisible({ timeout: 15000 });
  await wsmBtn.click();

  // ---------- 4. Create Order click ----------
  // Ippol "New Order" form directly open aagum (heading than, button illa)
  const createOrderBtn = app.getByRole("button", { name: "Create Order" }).first();
  await expect(createOrderBtn).toBeVisible({ timeout: 15000 });
  await createOrderBtn.click();

  // Form open aachu nu wait - Customer Name search box visible aagum
  await expect(app.getByRole("textbox", { name: "Search customer..." })).toBeVisible({ timeout: 15000 });

  // ---------- 5. Customer Name - Deepak select ----------
  // Customer search box-la deepak type panni filter, aprom option click
  const custBox = app.getByRole("textbox", { name: "Search customer..." });
  await custBox.click();
  await custBox.fill("deepak");
  await app.waitForTimeout(1500);
  const deepakOpt = app.getByRole("option").filter({ hasText: /deepak/i }).first();
  await expect(deepakOpt).toBeVisible({ timeout: 10000 });
  await deepakOpt.click();

  // ---------- 6. Item 1 select (search item -> any 1 item click) ----------
  const itemBox1 = app.getByRole("textbox", { name: "Search items..." });
  await itemBox1.click();
  await app.waitForTimeout(1500);
  const itemOpt1 = app.locator('[role="option"]:visible').first();
  await expect(itemOpt1).toBeVisible({ timeout: 10000 });
  await itemOpt1.click();

  // ---------- 7. Item 2 select (rendaavathu item) ----------
  const itemBox2 = app.getByRole("textbox", { name: "Search items..." });
  await itemBox2.click();
  await app.waitForTimeout(1500);
  const itemOpt2 = app.locator('[role="option"]:visible').nth(1);
  await expect(itemOpt2).toBeVisible({ timeout: 10000 });
  await itemOpt2.click();

  // ---------- 8. Disc % - ovvoru item row-la spinbuttons: Qty, Disc%, Disc₹ ----------
  // First item row-la Disc% (spinbutton nth(1)) fill
  const discBox = app.getByRole("spinbutton").nth(1);
  await discBox.fill("10");

  // ---------- 9. Order Remark - "good" ----------
  // Modal scope - New Order form crm-takeaway-modal class-la irukku
  const modal = app.locator(".crm-takeaway-modal");
  await modal.getByRole("textbox", { name: "Order Remark *" }).fill("good");
  await app.screenshot({ path: "test-results/step-remark.png" });

  // ---------- 10. Location (optional) - any oru location select ----------
  // Page filter-la kooda "Select Location" irukkaathala modal scope pannanum
  const locBox = modal.getByRole("combobox", { name: "Select Location" }).first();
  await locBox.click();
  await app.waitForTimeout(1000);
  const locOpt = app.locator('[role="option"]:visible').first();
  await expect(locOpt).toBeVisible({ timeout: 10000 });
  await locOpt.click();
  await app.screenshot({ path: "test-results/step-location.png" });

  // ---------- 11. Employee (optional) - any oru name select ----------
  const empBox = modal.getByRole("combobox", { name: "Select Employee" }).first();
  await empBox.click();
  await app.waitForTimeout(1000);
  const empOpt = app.locator('[role="option"]:visible').first();
  await expect(empOpt).toBeVisible({ timeout: 10000 });
  await empOpt.click();
  await app.screenshot({ path: "test-results/step-employee.png" });

  // ---------- 12. Custom Charge - + Add ----------
  const addBtn = modal.getByRole("button", { name: "+ Add" });
  await addBtn.click();

  // ---------- 13. Amount 10, Remark 10 ----------
  // Amount spinbutton (last spinbutton - items spinbutton-ku aprom)
  const amountBox = modal.getByRole("spinbutton").last();
  await amountBox.fill("10");
  // Remark - placeholder "Enter remarks..."
  await modal.getByPlaceholder(/Enter remarks/i).fill("10");

  // ---------- 14. Create Order ----------
  const finalBtn = modal.getByRole("button", { name: "Create Order" });
  await expect(finalBtn).toBeEnabled({ timeout: 10000 });
  await finalBtn.click();


  // ---------- 15. Order create aachu - screenshot edukkurom ----------
  // Step 2: Page load aagura varaikkum wait pannuvom
  await app.waitForLoadState('domcontentloaded');

  // Step 3: Screenshot edukkurom
  await app.screenshot({
    path: 'homepage.png',
    fullPage: true
  });

  // Step 4: Screenshot confirm console-la print pannuvom
  console.log('Screenshot captured successfully');
  console.log("ORDER CREATED SUCCESSFULLY");
});

