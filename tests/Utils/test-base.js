import { test as base } from '@playwright/test';

export const customtest = base.extend({
  testDataForOrder: {
    username: "abhishek7512@gmail.com",
    password: "Abhishek#7512",
    productName: "ZARA COAT 3"
  }
});