const {test,expect} = require("@playwright/test")

test("Keyboard Action", async ({page})=>{

await page.goto("https://www.google.com/")

await page.locator("//*[@name='q']").focus()

await page.keyboard.type("Happy Birthday$")

await page.keyboard.press("ArrowLeft")

await page.keyboard.down("Shift")

for(let i=0;i<'Birthday'.length;i++)
{
    await page.keyboard.press("ArrowLeft")

}

await page.keyboard.up("Shift")

await page.keyboard.press("Delete")

await page.keyboard.press("Enter")


})