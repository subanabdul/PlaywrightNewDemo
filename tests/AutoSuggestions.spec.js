const {test,expect} = require("@playwright/test")

test("Keyboard Action", async ({page})=>{

await page.goto("https://www.google.com/")

await page.locator("//*[@name='q']").type("Mukesh Otwani")

await page.waitForSelector("//li[@role='presentation']")

const elements = await page.$$("//li[@role='presentation']")

for(let i =0;i<elements.length;i++)
{
   const text = await elements[i].textContent()

   await page.waitForTimeout(2000)
     if(text.includes("youtube"))
     {
        await elements[i].click()
        break
     }
}

})