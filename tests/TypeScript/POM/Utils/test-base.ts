import {test as baseTest} from '@playwright/test';

interface testDataForOrder {
    username: string;
    password: string;
    productName: string;
};

export const customtest= baseTest.extend<{testDataForOrder:testDataForOrder}>(
   {
     testDataForOrder  : {
    username       :"abhishek7512@gmail.com" ,     
    password       : "Abhishek#7512" ,
    productName    : "ZARA COAT 3"
        }
   }    
)