import { test, expect } from "@playwright/test";

test("Open YEN RECIPE ", async ({ page }) => {

    await page.goto("https://invoice.bestmummy.co.in/");

    await page.getByLabel("Email or Username").fill("gokul@vmasoft.in");
    await page.getByPlaceholder("Enter your password").fill("Gokul@123");

    // Login click - app popup new window-la open pannalam, same tab-la pogalam
    // rendukum support panna popup-a wait pannom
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
                "Andha browser-la logout pannunga (illa test browser-la logout aana user), " +
                "aprom test thirumba run pannunga. App single-session allow pannuthu.");
        }
    }

    // Same tab-la YEN Recipe varutha illa popup-vandhucha nu race
    const app = await Promise.race([
        page.getByRole("button", { name: "YEN Recipe" })
            .waitFor({ state: "visible", timeout: 25000 })
            .then(() => page),
        popupPromise,
    ]).then((r) => r ?? page);

    if (app.isClosed()) {
        throw new Error("Login failed - page closed and no popup opened. Password/account check pannunga.");
    }

    // Login success illa na - error message + screenshot print pannu
    try {
        await expect(app.getByRole("button", { name: "YEN Recipe" })).toBeVisible({ timeout: 15000 });
    } catch (e) {
        if (!app.isClosed()) {
            const errText = await app.locator("body").innerText().catch(() => "");
            console.log("LOGIN FAILED! Page la iruntha message:", errText.replace(/\s+/g, " ").slice(0, 300));
            await app.screenshot({ path: "test-results/login-failure.png", fullPage: true }).catch(() => {});
        }
        throw e;
    }

    const yenBtn = app.getByRole("button", { name: "YEN Recipe" });
    await yenBtn.highlight();
    await yenBtn.click();

    // Store Kitchen Master illa, Recipe button-a click pannanum
    const recipeBtn = app.getByRole("button", { name: /^Recipe$/ });
    await expect(recipeBtn).toBeVisible({ timeout: 15000 });
    await recipeBtn.highlight();
    await recipeBtn.click();

    // YEN Recipe list page load aganum

    // Add New click panni Create page ku poga
    const addNewBtn = app.getByRole("button", { name: /Add New/i });
    await expect(addNewBtn).toBeVisible({ timeout: 15000 });
    await addNewBtn.scrollIntoViewIfNeeded();
    await addNewBtn.highlight();
    await addNewBtn.click();
    // Create New Recipe page vandhucha nu wait - retry click vendaam (race issue)
    await expect(app.getByText("Create New Recipe")).toBeVisible({ timeout: 20000 });

    // 1. Item Type = KIT - label illa, combobox first
    await app.getByRole("combobox").first().click();
    await app.getByRole("option", { name: /^KIT$/i }).click();

    // 1b. Item Name must - list romba perusu, type panni filter panni Enter
    const itemBox = app.getByRole("combobox", { name: "Item Name" });
    await itemBox.click();
    await itemBox.fill("BC BD CAKE - BC WHITE FOREST 1KG");
    await app.waitForTimeout(1000);
    // enable option iruntha click, illana Enter
    const enabledOpt = app.locator('li[role="option"]:not([aria-disabled="true"])').first();
    await expect(enabledOpt).toBeVisible({ timeout: 10000 });
    await enabledOpt.click();
    await app.waitForTimeout(1000);

    // 2. Total Kit Output Qty = 5
    await app.getByRole("textbox", { name: "Total Kit Output Qty" }).fill("5");

    // 3. Add Ingredient -> 1/2 KG CAKE BOX -> Kit Qty 10000
    await app.getByRole("button", { name: /Add Ingredient/i }).click();
    await app.getByRole("combobox", { name: "Search ingredients" }).fill("1/2 KG CAKE BOX");
    await app.getByRole("combobox", { name: "Search ingredients" }).press("Enter");
    // table row la Kit Qty textbox (peru illa) - first row textbox
    await app.locator("table tbody tr").first().getByRole("textbox").fill("10000");

    // 4. Add SubKit -> PANEER MASALA -> 500 grams
    await app.getByRole("button", { name: /Add SubKit/i }).click();
    const subkitBox = app.getByRole("combobox", { name: "Select SUBKIT Recipe" });
    await subkitBox.click();
    await subkitBox.fill("PANEER");
    await expect(app.locator("li[role=option]").first()).toBeVisible({ timeout: 10000 });
    await app.getByRole("option", { name: /PANEER MASALA/i }).first().click();
    await app.getByRole("textbox", { name: "Required Qty (Grams)" }).fill("500");

    // 5. Apply - recipe select aana aprom enable aagum
    await expect(app.getByRole("button", { name: /^Apply$/ })).toBeEnabled({ timeout: 10000 });
    await app.getByRole("button", { name: /^Apply$/ }).click();

    // 6. Baking weight loss = 200
    await app.getByRole("textbox", { name: "Baking Weight Loss (g)" }).fill("200");

    // 7. Final Create
    const createBtn = app.getByRole("button", { name: /^Create$/ });
    await createBtn.highlight();
    await createBtn.click();
    });
