const {expect, test}= require("@playwright/test")

test("Get title and url of the application" , async({page})=>{
  await page.goto("https://github.com/");

  let title = await page.title();
  let url = await page.url();
  console.log("url="+ url)  
  console.log("title=" +title)
})