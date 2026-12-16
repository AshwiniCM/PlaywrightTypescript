import {expect, test} from "@playwright/test"

test("for my understanding" , async({page})=>{
await page.goto("https://sgtestinginstituteapp.onrender.com/");
let title= page.title();
console.log("title of the application"  +title)

let url = page.url();
console.log("url of the application"   +url)
})