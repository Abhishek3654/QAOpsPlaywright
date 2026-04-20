const { test, expect } = require('@playwright/test');

// ============================================================
// TEST 1: Basic page title verification (sanity check)
// ============================================================

test('Browser Recall test', async ({ page }) => {

    // STEP 1: Navigate to the practice site
    await page.goto("https://testautomationpractice.blogspot.com/");

    // STEP 2: Print the page title to console (for debugging)
    console.log(await page.title());

    // STEP 3: Assert the page title matches expected value
    await expect(page).toHaveTitle("Automation Testing Practice");

});


// ============================================================
// TEST 2: Full E2E flow — Register → Login → Add to Cart → Checkout
// ============================================================

test.only('Register account', async ({ page }) => {

    // ── SETUP ─────────────────────────────────────────────────
    // Generate a unique email each run so registration never conflicts
    const password = "Abhi7512";
    const email = `abhi${Date.now()}@gmail.com`;


    // ── STEP 1: Navigate to the Login/Register page ───────────
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("Page title:", await page.title());


    // ── STEP 2: Define all Registration form locators ─────────
    // Grouped here so they are easy to find and maintain
    const register        = page.locator(".text-reset");           // "Register here" link
    const firstName       = page.locator("#firstName");
    const lastName        = page.locator("#lastName");
    const emailId         = page.locator("#userEmail");
    const phoneNo         = page.locator("#userMobile");
    const passwordField   = page.locator("#userPassword");
    const confirmPassword = page.locator("#confirmPassword");
    const radioBtn        = page.locator('input[value="Male"]');
    const dropdown        = page.locator('select[formcontrolname="occupation"]');
    const checkBox        = page.locator('input[type="checkbox"]');
    const registerBtn     = page.locator("#login");                // Submit button on register form


    // ── STEP 3: Click "Register here" to open the registration form ──
    await register.click();


    // ── STEP 4: Fill in the registration form fields ──────────
    await firstName.fill("Abhi");
    await lastName.fill("Abhi");
    await emailId.fill(email);
    await phoneNo.fill("9876543210");
    await passwordField.fill(password);
    await confirmPassword.fill(password);


    // ── STEP 5: Select gender radio button ───────────────────
    await radioBtn.click();


    // ── STEP 6: Select occupation from dropdown ───────────────
    await dropdown.selectOption({ label: "Engineer" });


    // ── STEP 7: Verify checkbox is unchecked, then check it ───
    // inputValue() → prints the value we are sending to the field
    // textContent() → prints the value displayed on the UI
    console.log("Before check:", await checkBox.isChecked()); // Expected: false
    await expect(checkBox).not.toBeChecked();                 // Assert checkbox is OFF before clicking

    await checkBox.click();

    await expect(checkBox).toBeChecked();                     // Assert checkbox is ON after clicking
    console.log("After check:", await checkBox.isChecked());  // Expected: true


    // ── STEP 8: Submit the registration form ──────────────────
    await registerBtn.click();


    // ── STEP 9: Define Login form locators ────────────────────
    const loginLink      = page.locator(".btn-primary");       // "Login" navigation button
    const loginEmailId   = page.locator("#userEmail");
    const loginPassword  = page.locator("#userPassword");
    const loginBtn       = page.locator("#login");             // Submit button on login form


    // ── STEP 10: Verify auto-populated email after registration ──
    // inputValue() reads what is currently in the input field
    console.log("Email in login field:", await loginEmailId.inputValue());


    // ── STEP 11: Navigate to Login page and log in ────────────
    await loginLink.click();
    await loginEmailId.fill(email);
    await loginPassword.fill(password);
    await loginBtn.click();


    // ── STEP 12: Wait for the product listing page to load ────
    // 'networkidle' waits until no network requests are in flight
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor(); // Wait for at least one product card to appear


    // ── STEP 13: Print all product names (debug / verification) ──
    const titles = await page.locator(".card-body b").allTextContents();
    console.log("All products:", titles);


    // ── STEP 14: Find the target product and add it to cart ───
    const productName = "ZARA COAT 3";

    // Filter the card that contains the product name text
    const product = page.locator('.card-body').filter({ hasText: productName });

    await expect(product).toBeVisible(); // Assert the product card is visible on the page
    await product.getByRole('button', { name: /add to cart/i }).click();


    // ── STEP 15: Open the Cart ────────────────────────────────
    await page.locator('button').filter({ hasText: 'Cart' }).first().click();
    await page.locator("div li").first().waitFor(); // Wait for cart items to render


    // ── STEP 16: Verify the product appears in the cart ───────
    // isVisible() returns a boolean — we assert it is truthy
    await expect(page.locator('h3:has-text("ZARA COAT 3")')).toBeVisible();


    // ── STEP 17: Proceed to Checkout ──────────────────────────
    await page.locator('.btn-primary').last().click();


    // ── STEP 18: Fill in the checkout / payment details ───────
    // Using nth() to target specific inputs by position on the page
    await page.locator('input[type="text"]').nth(1).fill("123");                   // CVV / card number field
    await page.locator('input[type="text"]').nth(2).fill("Abhishek");              // Name on card
    await page.locator('input[type="text"]').nth(3).fill("rahulshettyacademy");    // Coupon code field


    // ── STEP 19: Apply the coupon code ────────────────────────
    await page.getByRole('button', { name: /Apply Coupon/i }).click();

    // Assert the coupon success message appears
    // Using locator-based assertion so Playwright's auto-retry kicks in
    await expect(page.locator('p:has-text("Coupon Applied")')).toContainText("Coupon Applied");


    // ── STEP 20: Select country from the autocomplete dropdown ──
    // pressSequentially sends keys one by one with a delay to trigger the dropdown
    await page.locator('[placeholder="Select Country"]').pressSequentially("ind", { delay: 150 });
    // Delay = 150ms between each key → i → (150ms) → n → (150ms) → d

    const countryDropdown = page.locator('.ta-results'); // The autocomplete results container
    await countryDropdown.waitFor();

    const optionsCount = await countryDropdown.locator("button").count();

    // Loop through all dropdown options and click "India"
    for (let i = 0; i < optionsCount; ++i) {
        const optionText = await countryDropdown.locator("button").nth(i).textContent();
        if (optionText.trim() === "India") {
            await countryDropdown.locator("button").nth(i).click();
            break;
        }
    }


    // ── STEP 21: Verify the email is pre-filled on the summary ──
    await expect(page.locator("label[type='text']")).toHaveText(email);

    // ── STEP 22: Place the order ──────────────────────────────
    await page.locator(".action__submit").click();
    


    // ── STEP 23: Verify the order confirmation message ────────
    // toContainText is more flexible than toHaveText — handles extra whitespace
    await expect(page.locator(".hero-primary")).toContainText("Thankyou for the order.");


    // ── STEP 24: Print the Order ID from confirmation page ────
    const orderIdLocator = page.locator("label.ng-star-inserted").first();
    const orderText = (await orderIdLocator.textContent())?.trim();
    const orderId = orderText?.match(/[a-z0-9]{24}/i)?.[0];
    console.log("Order ID:", orderId);

    // STEP 25: Check in orderId from order section and load the order table
    await page.locator(".btn-custom .fa-handshake-o").click();
    await page.locator("table").waitFor();

    // STEP 26: Extract orderid from table and view the order
    const row=await page.locator("tbody tr");

    for(let i=0; i<await row.count(); ++i)
    {
        const rowOrderId= await row.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId))
        {
            await row.nth(i).locator("button").first().click();

            break;
        }
    }
    const orderIdDetails=await page.locator(".col-text").first().textContent();

    expect(orderId.includes(orderIdDetails)).toBeTruthy();
});