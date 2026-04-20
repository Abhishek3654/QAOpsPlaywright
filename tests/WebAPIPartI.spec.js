const { test, expect, request } = require("@playwright/test");

let token;
let productId;

// ✅ Correct payload
const loginPayload = {
  userEmail: "abhishek7512@gmail.com",
  userPassword: "Abhishek#7512"
};

test.beforeAll(async () => {

  // 🌐 Base API context
  const apiContext = await request.newContext({
    baseURL: "https://rahulshettyacademy.com"
  });

  // 🔐 LOGIN API
  const loginResponse = await apiContext.post(
    "/api/ecom/auth/login",
    { data: loginPayload }
  );

  expect(loginResponse.status()).toBe(200);

  const loginJson = await loginResponse.json();
  token = loginJson.token;

  console.log("Token:", token);

  // 🔑 Authenticated API context
  const authContext = await request.newContext({
    baseURL: "https://rahulshettyacademy.com",
    extraHTTPHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  // 📦 GET PRODUCTS
  const productResponse = await authContext.get(
    "/api/ecom/product/get-all"
  );

 // expect(productResponse.status()).toBe(200);

  const productJson = await productResponse.json();

  // 🎯 Find product
  const product = productJson.data.find(
    p => p.productName === "ZARA COAT 3"
  );

  productId = product._id;

  console.log("Product ID:", productId);
});

test("Client API + UI Flow", async ({ page }) => {

  // 🚀 Inject token → skip login
  await page.addInitScript(value => {
    window.localStorage.setItem("token", value);
  }, token);

  // 🌐 Open dashboard
  await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

  // ⏳ Wait for products
  await page.locator(".card-body").first().waitFor();

  // 🧾 Debug product list
  const titles = await page.locator(".card-body b").allTextContents();
  console.log("Products:", titles);

  // 🎯 Select product
  const productName = "ZARA COAT 3";
  const productCard = page.locator(".card-body").filter({ hasText: productName });

  await expect(productCard).toBeVisible();
  await productCard.getByRole("button", { name: /add to cart/i }).click();

  // 🛒 Go to cart
  await page.locator("button:has-text('Cart')").click();
  await page.locator("div li").first().waitFor();

  // ✅ Verify cart
  await expect(page.locator(`h3:has-text("${productName}")`)).toBeVisible();

  // 💳 Checkout
  await page.locator(".btn-primary").last().click();

  // 🧾 Fill details
  await page.locator("input[type='text']").nth(1).fill("123");
  await page.locator("input[type='text']").nth(2).fill("Abhishek");
  await page.locator("input[type='text']").nth(3).fill("rahulshettyacademy");

  // 🎟️ Apply coupon
  await page.getByRole("button", { name: /Apply Coupon/i }).click();
  await expect(page.locator("p:has-text('Coupon Applied')"))
    .toContainText("Coupon Applied");

  // 🌍 Select country
  await page.locator("[placeholder='Select Country']")
    .pressSequentially("ind", { delay: 150 });

  const dropdown = page.locator(".ta-results");
  await dropdown.waitFor();

  const options = dropdown.locator("button");
  const count = await options.count();

  for (let i = 0; i < count; i++) {
    const text = await options.nth(i).textContent();
    if (text.trim() === "India") {
      await options.nth(i).click();
      break;
    }
  }

  // 👤 Verify email
  await expect(page.locator(".user__name label"))
    .toHaveText(loginPayload.userEmail);

  // 📦 Place order
  await page.locator(".action__submit").click();

  // ✅ Confirmation
  await expect(page.locator(".hero-primary"))
    .toContainText("Thankyou for the order.");

  // 🆔 Capture order ID
  const orderText = await page.locator("label.ng-star-inserted").first().textContent();
  const orderId = orderText.trim().match(/[a-z0-9]{24}/i)[0];

  console.log("Order ID:", orderId);

  // 📂 Go to orders
  await page.locator(".btn-custom .fa-handshake-o").click();
  await page.locator("table").waitFor();

  const rows = page.locator("tbody tr");
  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();

    if (orderId.includes(rowOrderId)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }

  const orderDetailsId = await page.locator(".col-text").first().textContent();

  expect(orderId.includes(orderDetailsId)).toBeTruthy();
});