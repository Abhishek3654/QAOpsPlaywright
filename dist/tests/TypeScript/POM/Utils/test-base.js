"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customtest = void 0;
const test_1 = require("@playwright/test");
;
exports.customtest = test_1.test.extend({
    testDataForOrder: {
        username: "abhishek7512@gmail.com",
        password: "Abhishek#7512",
        productName: "ZARA COAT 3"
    }
});
