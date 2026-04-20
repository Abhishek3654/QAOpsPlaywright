import { test, expect } from "@playwright/test";


test('Post API create Booking', async({request})=>{

    //req Body
    const reqBody=
    {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

    //send post req
    const response=await request.post("https://restful-booker.herokuapp.com/booking", {data:reqBody})

    const respBody=await response.json(); //extract response
    console.log(respBody);

    //validate status code
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    
    //validate response body from output
    expect(respBody).toHaveProperty("bookingid");
    expect(respBody).toHaveProperty("booking");
    expect(respBody).toHaveProperty("booking.additionalneeds");

    //validate booking details from output
    const booking=respBody.booking;

    expect(booking).toMatchObject({
     "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "additionalneeds" : "Breakfast"
});

    expect(booking.bookingdates).toMatchObject({
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    });


});