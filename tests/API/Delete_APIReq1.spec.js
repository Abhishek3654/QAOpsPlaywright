/*
create booking
get booking
update booking 
delete booking 
*/
import {test, expect} from '@playwright/test';
import fs from 'fs';
 function readJson(filepath){
    return JSON.parse(fs.readFileSync(filepath,'utf-8'))
}

test("Delete booking(patch)", async({request})=>{
      //1.create booking post
    const postReqBody=readJson("testdata/post_request_body.json");
    const postResponse=await request.post(`https://restful-booker.herokuapp.com/booking`,
        {data:postReqBody,
         headers:{
            "content-type":"application/json"
         }
        });

    const postResponseBody=await postResponse.json();
    console.log(postResponseBody)

    const bookingid=postResponseBody.bookingid;
    console.log("Booking is created")
    console.log(bookingid);

    //get booking
    const getResponse=await request.get(`https://restful-booker.herokuapp.com/booking/${bookingid}`);
    const getResponseBody=await getResponse.json();
    console.log("Booking Details..")
    console.log(getResponseBody)

    //create token
    const tokenReqBody=readJson("testdata/token_request_body.json");
        const tokenCreateResponse=await request.post(`https://restful-booker.herokuapp.com/auth`,{data:tokenReqBody});
        const text = await tokenCreateResponse.text();
        console.log(text);
        expect(tokenCreateResponse.ok()).toBeTruthy();
    
        const tokenResponeBody=await tokenCreateResponse.json();
        const token =tokenResponeBody.token;
        const tokenResponseBody = JSON.parse(text);
        console.log(token);

        //update req
        const UpdateReqBody=readJson("testdata/put_request_body.json");
        const updateResponse=await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`, 
       
        {
            headers:
            {
            "cookie":`token=${token}`,
            },
             data:UpdateReqBody
        });

         const updateResponseBody=await updateResponse.json();
        console.log(updateResponseBody);

        //delete req
        const deleteResponse=await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingid}`,
            {
                headers:{cookie:`token=${token}`},
            }
        )
        expect(deleteResponse.statusText()).toBe("Created");
        expect(deleteResponse.status()).toBe(201);
        



       

});