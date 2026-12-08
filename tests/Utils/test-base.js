const { test } = require('@playwright/test');

const customTest = test.extend(
    {
        testDataForOrder: {
            userMail: "chrisgayle@gmail.com",
            userPassword: "Qwerty@123",
            productName: "iphone 13 pro"
        }
    }
);

module.exports = { customTest };