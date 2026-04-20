import { test, expect } from "@playwright/test";
import { faker, Faker } from "@faker-js/faker";
import { DateTime } from "luxon";


test('create API Post Booking using random data using facker library', async({request})=>{
//cmd for faker lib for generating random data--npm install @faker-js/faker
//cmd for luxon for working with dates and times in javascript--npm install luxon


    //data generation using faker library
    const firstname=faker.person.firstName();
    const lastname=faker.person.lastName();
    const totalprice=faker.number.int({min:100,max:5000});
    const depositepaid=faker.datatype.boolean();

    const checkin=DateTime.now().toFormat("yyyy-MM-dd")
    const checkout=DateTime.now().plus({day:5}).toFormat("yyyy-MM-dd")

    const additionalneed="super bowl"


    //request body
    const reqBody=
    {
    "firstname" :firstname,
    "lastname" : lastname,
    "totalprice" : totalprice,
    "depositpaid" : depositepaid,
    "bookingdates" : {
        "checkin" : checkin,
        "checkout" : checkout
    },
    "additionalneeds" : additionalneed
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