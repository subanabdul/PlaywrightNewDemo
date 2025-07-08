const{test,expect} = require("@playwright/test")

test('Handle Frames', async ({page})=> {

await page.goto("https://docs.oracle.com/javase/8/docs/api/")

const iframe = await page.frameLocator("//*[@name='packageListFrame']")

await iframe.locator("//*[text()='java.applet']").click()

await page.waitForTimeout(3000)

})