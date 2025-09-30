const{test,expect}=require("@playwright/test")
const { log } = require("console")

test("Select value from Dropdown",async function({page}){

    console.log("dropdown test")
await page.goto("https://omayo.blogspot.com/")

/*
first preference is Lable(visible test)
next go with Value
then go with Index
*/

await page.locator("#drop1").selectOption({label:"doc 2"})

await page.waitForTimeout(2000)

await page.locator("#drop1").selectOption({value:"mno"})

await page.waitForTimeout(1000)

await page.locator("#drop1").selectOption({index:1})

/*const value = await page.locator("#drop1").textContent()

console.log("All drop down values"+ value)

await expect(value.includes("doc 2")).toBeTruthy()
*/


let dd = await page.$("#drop1")
let alldd=await dd.$$("option")

let ddstatus = false

for(let i =0;i<alldd.length;i++)
{
    let element = alldd[i]
    let value=await element.textContent()

    console.log("All the values in Dropdown :"+value)

    if(value.includes("doc 3"))
    {
       ddstatus =true
       break
    }
}
     
        await expect(ddstatus).toBeTruthy()

        await page.locator("#multiselect1").selectOption(["volvox","audix"])

        await page.waitForTimeout(2000)
        
})