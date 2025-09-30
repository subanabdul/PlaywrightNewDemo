const {expect}= require("@playwright/test")

class HomePage{

    
    constructor(page)
    {

        this.page=page
        this.cartoption="//*[text()='Cart']"
        this.menu="//*[@alt='menu']"
        this.signout="//*[text()='Sign out']"

    }

    async verifyCartOption()
    {
        await expect(this.page.locator(this.cartoption)).toBeVisible()
    }

    async logoutFromApplication()
    {
        await this.page.click(this.menu)
        await this.page.click(this.signout)
    }
}

module.exports=HomePage;