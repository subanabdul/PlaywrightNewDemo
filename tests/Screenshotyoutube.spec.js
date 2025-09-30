const{test,expect}=require("@playwright/test")

test("Screenshot on youtube", async({page})=> {

await page.goto("https://www.youtube.com/")

await page.locator("//*[@name='search_query']").fill("api testing")

await page.locator("//*[@name='search_query']").press("Enter")

await page.waitForTimeout(2000)

//page screenshot

await page.screenshot({path:'./screenshots/page.png'})

//full page screenshot

await page.screenshot({path:'./screenshots/fullpage.png',fullPage:true})

})