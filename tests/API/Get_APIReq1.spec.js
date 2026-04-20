import { test ,expect } from "@playwright/test";

test("Get req details by id -path parameter", async({request})=>{

   const bookingId=1721; //pass as path parameter

   //send get req aong with path parameter
   const response= await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`)

   //parse response and print
   const responseBody=await response.json();
   console.log(responseBody);

   //assertion
   expect(response.ok()).toBeTruthy();
   expect(response.status()).toBe(200);

});

test("Get req details by id -Query parameter", async({request})=>{

   const firstname="Jim";
   const lastname="Brown";

   //send get req aong with path parameter
   const response= await request.get("https://restful-booker.herokuapp.com/booking",
    {params:
        (firstname ,
        lastname)
    })

   //parse response and print
   const responseBody=await response.json();
   console.log(responseBody);

   //assertion
   expect(response.ok()).toBeTruthy();
   expect(response.status()).toBe(200);

   //validate bookingid , idnumber and value of number greater than 0
   for(const item of responseBody )
   {
     expect(item).toHaveProperty("bookingid");
     //expect(typeof item.bookingId).toBe("number");
     expect(item.bookingId).toBeGreaterThan(0);

   }

});