const {test, expect} = require("@playwright/test")

test("Launch browser and Url", async({page})=>{
    await page.goto("https://github.com/");
    await page.waitForTimeout(3000)

} )