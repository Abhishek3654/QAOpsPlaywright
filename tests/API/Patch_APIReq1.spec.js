import { test, expect } from "@playwright/test";
import fs from 'fs';
/*
data-json file
create token'

1.create booking post
2.partial update booking patch

*/


    function readJson(filepath){
    return JSON.parse(fs.readFileSync(filepath,'utf-8'))
}

test("Partial Update booking(patch)", async({request})=>{

    //1.create booking post
    const reqBody=readJson("testdata/post_request_body.json");
    const createResponse=await request.post(`https://restful-booker.herokuapp.com/booking`,
        {data:reqBody,
         headers:{
            "content-type":"application/json"
         }   
        });
    
    //expect(createResponse.ok()).toBeTruthy();


    const responseBody=await createResponse.json();
    const bookingid=responseBody.bookingid;
    console.log(bookingid);


    //2.Partial update booking put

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

    
    //sending update
    const patchReqBody=readJson("testdata/patch_request_body.json");
    const patchResponse=await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingid}`, 
       
        {
            headers:
            {
            "cookie":`token=${token}`,
            },
             data:patchReqBody
        });

        //expect(updateResponse.ok()).toBeTruthy();
        //expect(updateResponse.status()).toBe(200);

        const partialUpdateResponseBody=await patchResponse.json();
        console.log(partialUpdateResponseBody);



});