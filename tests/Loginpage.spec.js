const{test,expect}=require("@playwright/test")
const Loginpage = require("../Pages/Login")
const HomePage = require("../Pages/Homepage")

test("Verify login",async function({page}){

await page.goto("https://freelance-learn-automation.vercel.app/login")

const loginpage =  new Loginpage(page)

await loginpage.loginToApplication()

await page.waitForTimeout(2000)

const homepage = new HomePage(page)

await homepage.verifyCartOption()

await homepage.logoutFromApplication()



})