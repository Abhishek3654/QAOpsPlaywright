const { test, expect } = require('@playwright/test');

// ============================================================
// TEST: Playwright Special Locators — Form → Shop → Checkout
// Covers: getByRole, getByLabel, getByPlaceholder, getByText,
//         XPath, pressSequentially, autocomplete dropdown loop
// ============================================================

test.only('Playwright special locators', async ({ page }) => {

    // ── STEP 1: Navigate to the Angular practice site ─────────
    await page.goto("https://rahulshettyacademy.com/angularpractice/");


    // ── STEP 2: Check the "I Love IceCream" checkbox ──────────
    // getByRole('checkbox') targets by ARIA role + accessible name
    await page.getByRole('checkbox', { name: "Check me out if you Love IceCreams!" }).check();

    // Assert it is actually checked after clicking
    await expect(
        page.getByRole('checkbox', { name: "Check me out if you Love IceCreams!" })
    ).toBeChecked();


    // ── STEP 3: Select Gender from dropdown ───────────────────
    // getByLabel targets the <select> linked to a <label> via for/id
    await page.getByLabel("Gender").selectOption("Female");


    // ── STEP 4: Fill in the Name field ────────────────────────
    // Using CSS class selector + .first() because there are multiple inputs with form-control
    await page.locator("input.form-control").first().fill("Abhishek");


    // ── STEP 5: Fill in the Password field ────────────────────
    // getByPlaceholder targets input by its placeholder attribute text
    await page.getByPlaceholder("password").fill("Abhishek");


    // ── STEP 6: Select the "Student" radio button ─────────────
    // getByRole('radio') targets by ARIA role + accessible name
    await page.getByRole("radio", { name: "Student" }).click();

    // Assert the radio is selected
    await expect(page.getByRole("radio", { name: "Student" })).toBeChecked();


    // ── STEP 7: Submit the form ───────────────────────────────
    // BUG FIX: Original had no .click() — button was never actually clicked
    await page.getByRole("button", { name: "Submit" }).click();


    // ── STEP 8: Navigate to the Shop page ────────────────────
    // getByRole('link') targets anchor tags by their visible text
    await page.getByRole('link', { name: 'Shop' }).click();


    // ── STEP 9: Wait for product cards to load ────────────────
    // Explicit wait to ensure the product grid is rendered before interacting
    await expect(page.locator('.card-body').first()).toBeVisible();


    // ── STEP 10: Add the first product to cart ────────────────
    // Clicks the first "Add to Cart" button on the product listing page
    // NOTE: To target a specific product by name, use:
    // const product = page.locator('.card-body').filter({ hasText: 'iphone X' });
    // await product.getByRole('button', { name: /add to cart/i }).click();
    await page.locator("button.btn-info").first().click();


    // ── STEP 11: Open the Cart ────────────────────────────────
    // Targets the cart nav link using its exact CSS classes
    await page.locator('a[class="nav-link btn btn-primary"]').click();


    // ── STEP 12: Proceed to Checkout ──────────────────────────
    // getByRole('button') with a regex name — case-insensitive match
    await page.getByRole("button", { name: /Checkout/i }).click();


    // ── STEP 13: Type into Country autocomplete field ─────────
    // pressSequentially types one character at a time to trigger the autocomplete suggestions
    // No delay added here — add { delay: 100 } if dropdown doesn't appear reliably
    await page.locator("#country").pressSequentially("ind");


    // ── STEP 14: Wait for the autocomplete dropdown to appear ─
    const dropdown = page.locator("div.suggestions ul"); // Suggestions list container
    // BUG FIX: removed incorrect `await` before page.locator() — locators are sync
    await dropdown.first().waitFor(); // Wait until the ul element is present in the DOM


    // ── STEP 15: Loop through dropdown options and select "India" ──
    const options = dropdown.locator("li"); // All <li> items inside the suggestions list
    const count = await options.count();    // Total number of available options

    for (let i = 0; i < count; i++) {
        const optionText = (await options.nth(i).textContent()).trim();
        if (optionText === "India") {
            await options.nth(i).click();
            break; // Stop looping once India is selected
        }
    }


    // ── STEP 16: Accept the Terms & Conditions ────────────────
    // getByText with regex — matches any visible text containing "I agree" + "Conditions"
    await page.getByText(/I agree.*Conditions/i).click();


    // ── STEP 17: Place the Order ──────────────────────────────
    // Targets the submit button by its CSS class
    await page.locator("input.btn-success").click();


    // ── STEP 18: Capture and verify the success message ───────
    // XPath locator — targets the alert div by its exact class attribute
    const successMsg = page.locator("//div[@class='alert alert-success alert-dismissible']");

    // Wait for the message to appear before reading it
    await successMsg.waitFor();

    const msgText = await successMsg.textContent();
    console.log("Order confirmation message:", msgText.trim());

    // BUG FIX: Original asserted `expect(msg).toContainText(text)` which always passes
    // because text was extracted FROM msg — it can never not contain itself.
    // Correct approach: assert against the known expected string fragment.
    await expect(successMsg).toContainText("Success");

});