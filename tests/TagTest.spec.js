const{test,expect}=require("@playwright/test")

test("you tube1 @smoke", async({page})=> {

await page.goto("https://www.youtube.com/")

await page.locator("//*[@name='search_query']").fill("api testing")

await page.locator("//*[@name='search_query']").press("Enter")

})

test("you tube2 @snatity", async({page})=> {

await page.goto("https://www.youtube.com/")

await page.locator("//*[@name='search_query']").fill("api testing")

await page.locator("//*[@name='search_query']").press("Enter")

})

test("you tube3 @smoke", async({page})=> {

await page.goto("https://www.youtube.com/")

await page.locator("//*[@name='search_query']").fill("api testing")

await page.locator("//*[@name='search_query']").press("Enter")

})