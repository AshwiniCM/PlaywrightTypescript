const{expect, test}=require("@playwright/test")

test("Demo2:aync:- first playwright test with function name", function show(){
    console.log("Demo2 aync:named function")
})

test("Demo2:async:- second playwright test wihtout function name", function(){
    console.log("Demo2 async: anonymous function")
})

test("Demo2:aysnc:- arrow function", async()=>{
    console.log("Demo2 async: arrow function");
})