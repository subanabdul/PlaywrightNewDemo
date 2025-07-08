const{test,expect} = require("@playwright/test")

test('Handle Alert', async ({page})=> {

     await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
     

     page.on('dialog', async(d) => {

        expect(d.type()).toContain("Alert")

        expect(d.message()).toContain("I am a JS Alert")

        await d.accept()
     })

      await page.locator("//button[text()='Click for JS Alert']").click()
})

test('Handle confirm box', async ({page})=> {

     await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
     

     page.on('dialog', async(dailogWindow) => {

        expect(dailogWindow.type()).toContain("confirm")

        expect(dailogWindow.message()).toContain("I am a JS confirm")

        await dailogWindow.accept()

        /*
        await dailogWindow.dismiss()
        */
     })

      await page.locator("//button[text()='Click for JS Confirm']").click()
})