import { test, expect } from "@playwright/test";
import fs from 'fs'; //node give access to file operations


test('create API Post Booking using json file', async({request})=>{

    //read data from json file
    const jsonFile= "testdata/post_request_body.json";
    const reqBody=JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));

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
     "firstname" : reqBody.firstname,
    "lastname" : reqBody.lastname,
    "totalprice" : reqBody.totalprice,
    "depositpaid" : reqBody.depositpaid,
    "additionalneeds" : reqBody.additionalneeds
});

    expect(booking.bookingdates).toMatchObject({
        "checkin" : reqBody.bookingdates.checkin,
        "checkout" : reqBody.bookingdates.checkout
    });


});