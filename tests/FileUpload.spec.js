const {test,expect} = require("@playwright/test")

test("Keyboard Action", async ({page})=>{

await page.goto("https://the-internet.herokuapp.com/upload")

await page.waitForTimeout(2000)

await page.locator("#file-upload").setInputFiles("./UploadFile/Image.png")

await page.waitForTimeout(2000)

await page.locator("#file-submit").click()

expect (await page.locator("//*[text()='File Uploaded!']")).toHaveText("File Uploaded!")

})