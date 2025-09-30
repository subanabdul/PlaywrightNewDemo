const{test,expect}=require("@playwright/test")
test("you tube", async({page})=> {

await page.goto("https://www.youtube.com/")

await page.locator("//*[@name='search_query']").fill("api testing")

await page.locator("//*[@name='search_query']").press("Enter")



})