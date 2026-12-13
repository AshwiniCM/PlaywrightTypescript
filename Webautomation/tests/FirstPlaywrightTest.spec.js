import {test, expect} from "@playwright/test"

test("First playwright test with function name", function display(){
console.log("First playwright test with function name");
}
)
test("Second playwright test with anonymous function", function(){
    console.log("Second playwright test without name");
})

test("Third playwright test with arrow expression", ()=>
{
    console.log("Third playwright test with arrow expression");
}
)