import { test, expect } from "@playwright/test";

test("Open YEN RECIPE ", async ({ page }) => {

    await page.goto("https://invoice.bestmummy.co.in/");

    await page.getByLabel("Email or Username").fill("gokul@vmasoft.in");
    await page.getByPlaceholder("Enter your password").fill("Gokul@123");

    await page.getByRole("button", { name: /sign in/i }).click();

    await expect(page).toHaveURL(/.*dashboard|.*home|.*invoice.*/i, { timeout: 15000 }).catch(() => {});

    await expect(page.getByRole("button", { name: "YEN Recipe" })).toBeVisible({ timeout: 15000 });

    const yenBtn = page.getByRole("button", { name: "YEN Recipe" });
    await yenBtn.highlight();
    await yenBtn.click();

    // Store Kitchen Master illa, Recipe button-a click pannanum
    const recipeBtn = page.getByRole("button", { name: /^Recipe$/ });
    await expect(recipeBtn).toBeVisible({ timeout: 15000 });
    await recipeBtn.highlight();
    await recipeBtn.click();

    // YEN Recipe list page load aganum

    // Add New click panni Create page ku poga
    const addNewBtn = page.getByRole("button", { name: /Add New/i });
    await expect(addNewBtn).toBeVisible({ timeout: 15000 });
    await addNewBtn.scrollIntoViewIfNeeded();
    await addNewBtn.highlight();
    await addNewBtn.click();
    // list page la iruntha thirumba click - intermittent miss aguthu
    try {
      await expect(page.getByText("Create New Recipe")).toBeVisible({ timeout: 8000 });
    } catch {
      await addNewBtn.click();
      await expect(page.getByText("Create New Recipe")).toBeVisible({ timeout: 15000 });
    }

    // 1. Item Type = KIT - label illa, combobox first
    await page.getByRole("combobox").first().click();
    await page.getByRole("option", { name: /^KIT$/i }).click();

    // 1b. Item Name must - list romba perusu, type panni filter panni Enter
    const itemBox = page.getByRole("combobox", { name: "Item Name" });
    await itemBox.click();
    await itemBox.fill("BC BD CAKE - BC WHITE FOREST 1KG");
    await page.waitForTimeout(1000);
    // enable option iruntha click, illana Enter
    const enabledOpt = page.locator('li[role="option"]:not([aria-disabled="true"])').first();
    await expect(enabledOpt).toBeVisible({ timeout: 10000 });
    await enabledOpt.click();
    await page.waitForTimeout(1000);

    // 2. Total Kit Output Qty = 5
    await page.getByRole("textbox", { name: "Total Kit Output Qty" }).fill("5");

    // 3. Add Ingredient -> 1/2 KG CAKE BOX -> Kit Qty 10000
    await page.getByRole("button", { name: /Add Ingredient/i }).click();
    await page.getByRole("combobox", { name: "Search ingredients" }).fill("1/2 KG CAKE BOX");
    await page.getByRole("combobox", { name: "Search ingredients" }).press("Enter");
    // table row la Kit Qty textbox (peru illa) - first row textbox
    await page.locator('table tbody tr').first().getByRole("textbox").fill("10000");

    // 4. Add SubKit -> PANEER MASALA -> 500 grams - dialog open ayirukum
    await page.getByRole("button", { name: /Add SubKit/i }).click();
    const subkitBox = page.getByRole("combobox", { name: "Select SUBKIT Recipe" });
    await subkitBox.fill("PANEER MASALA");
    await expect(page.getByRole("option", { name: /PANEER MASALA/i })).toBeVisible({ timeout: 10000 });
    await subkitBox.press("ArrowDown");
    await subkitBox.press("Enter");
    await expect(subkitBox).toHaveValue(/PANEER MASALA/i, { timeout: 10000 });
    await page.getByRole("textbox", { name: "Required Qty (Grams)" }).fill("500");

    // 5. Apply - recipe select aana aprom enable aagum
    await expect(page.getByRole("button", { name: /^Apply$/ })).toBeEnabled({ timeout: 10000 });
    await page.getByRole("button", { name: /^Apply$/ }).click();

    // 6. Baking weight loss = 200
    await page.getByRole("textbox", { name: "Baking Weight Loss (g)" }).fill("200");

    // 7. Final Create
    const createBtn = page.getByRole("button", { name: /^Create$/ });
    await createBtn.highlight();
    await createBtn.click();


});