const{test,expect}=require('@playwright/test')

test("verify the application title",async ({page})=> {

    await page.goto("https://www.google.com/")
    const url =await page.url()

    console.log("the Title "+ url)

    const title = await page.title()
     console.log("the page title "+ title)

     await expect(page).toHaveTitle("Google")



})