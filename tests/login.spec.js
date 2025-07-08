const{test,expect}=require("@playwright/test")

test("Verify login",async function({page}){

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
   
    await page.getByPlaceholder("Username").type("Admin",{delay:200})

    await page.locator("//*[@type='password']").type("admin123",{delay:100})

    await page.locator("//*[@type='submit']").click()

    await expect(page).toHaveTitle("OrangeHRM")

    await page.getByAltText("profile picture").first().click()

    await page.getByText("Logout").click()

    await expect(page).toHaveURL(/login/)


})
