const{test, expect}=require('@playwright/test');
const { text } = require('node:stream/consumers');

test("Full Booking flow with event creation" , async({page})=>{

// Step 1 — Login
// - Navigate to /login
// - Fill email field (locate by placeholder you@email.com)
// - Fill password field (locate by label Password)
// - Click the login button (locate by id #login-btn)
// - Assert: link with text Browse Events → is visible (confirms login success)
    const email="testAK@gmail.com";
    const password="Abhishek#7512";
    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder("you@email.com").fill(email);
    await page.getByLabel("Password", {exact:true}).fill(password);
    await page.locator("#login-btn").click();
    await page.getByText("Browse Events →").first().waitFor();
    await expect(page.getByText("Browse Events →")).toBeVisible();
    
// Step 2 — Create a new event
// - Navigate to /admin/events
// - Generate a unique event title using Test Event ${Date.now()} — store this in a variable, you will need it throughout the test
// - Fill Title field (locate by id #event-title-input)
// - Fill Description textarea (locate using #admin-event-form textarea)
// - Fill City field (locate by label City)
// - Fill Venue field (locate by label Venue)
// - Fill Event Date & Time field (locate by label Event Date & Time) — use your futureDateValue() helper
// - Fill Price ($) field (locate by label Price ($)) — use any number e.g. 100
// - Fill Total Seats field (locate by label Total Seats) — use 50
// - Click the submit button (locate by id #add-event-btn)
// - Assert: toast message Event created! is visible
   
    await page.getByText('Admin').click();
    await page.locator(".flex.items-center").nth(4).click();
    const title= `Test Event ${Date.now()}`;
    await page.locator("#event-title-input").fill(title);
    await page.locator("#admin-event-form textarea").fill("Abhishek Playwright EVENT");
    await page.locator("#category").selectOption({value:"Workshop"});
    await page.getByLabel("city").fill("Sangli");
    await page.getByLabel("Venue").fill("Sangli");
    
    function futureDateValue(daysToAdd = 3) {
    const date = new Date();
    date.setDate(date.getDate() + daysToAdd);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = "10";   // you can customize
    const minutes = "30";

    return `${year}-${month}-${day}T${hours}:${minutes}`;
    }
    const futureDate = futureDateValue(5);
    await page.getByLabel("Event Date & Time").fill(futureDate);

    await page.getByLabel("Price ($)").fill("100");
    await page.getByLabel("Total Seats").fill("50");
    await page.locator("#add-event-btn").click();
    await expect(page.getByText("Event created!")).toBeVisible();
    
    
// Step 3 — Find the event card and capture seats
// - Navigate to /events
// - Get all event cards (locate by data-testid="event-card")
// - Assert the first card is visible (confirms page loaded)
// - From all cards, filter for the one that contains your event title text
// - Assert the matched card is visible (timeout 5 seconds)
// - Read the seat count text from that card (locate element containing text seat, parse integer from its inner text) 
// — store this as seatsBeforeBooking
     
    await page.locator("#nav-events").click();
    const eventCards=await page.getByTestId('event-card');
    const cardCount=await eventCards.count();
    for (let i=0; i<cardCount; i++)
    {
        const card=eventCards.nth(i);
        console.log(await card.textContent());
    }

    const firstCard=  eventCards.nth(0);
    await expect(firstCard).toBeVisible();

    const myCard=eventCards.nth(4);
    const cardTitle=await myCard.locator("h3").textContent();
    console.log(cardTitle);
    await expect(myCard).toBeVisible({timeout:5000});

    const seatText=await myCard.locator('span[class="text-xs font-semibold text-emerald-600"]').innerText();
    const match = seatText.match(/\d+/);
    const seatsBeforeBooking = match ? parseInt(match[0], 10) : 0;
    console.log(seatsBeforeBooking);
//Step 4 — Start booking

// On the matched event card, click the Book Now button (locate by data-testid="book-now-btn" inside the card)
    
    await myCard.getByTestId("book-now-btn").click();

//     Step 5 — Fill booking form

// - Assert: element with id #ticket-count has text 1 (default quantity)

// - Fill Full Name (locate by label Full Name)

// - Fill Email (locate by id #customer-email)

// - Fill Phone (locate by placeholder +91 98765 43210)

// - Click the confirm button (locate by CSS class .confirm-booking-btn)

    await expect(page.locator("#ticket-count")).toHaveText("1");

    const name="Abhi K";
    const mobileNo="+91 98765 43210";

    await page.getByLabel("Full Name").fill(name);
    await page.locator("#customer-email").fill(email);
    await page.getByPlaceholder("+91 98765 43210").fill(mobileNo);
    await page.locator(".confirm-booking-btn").click();

    
//     Step 6 — Verify booking confirmation

// - Locate the booking reference element (locate by CSS class .booking-ref, take .first())

// - Assert it is visible

// - Read its inner text, trim it — store as bookingRef



    const bookingRefElement=  page.locator(".booking-ref").first();
    await expect(bookingRefElement).toBeVisible();
    const bookingRef=(await bookingRefElement.innerText()).trim();
    
    console.log(bookingRef);
    await page.pause();
});