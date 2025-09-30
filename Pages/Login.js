class LoginPage{


    constructor(page)
    {
      this.page=page
      this.username= "#email1"
      this.password= "#password1"
      this.loginbutton="//*[text()='Sign in']"

    }

    async loginToApplication ()
    {
       await this.page.fill(this.username,"admin@gmail.com")
       await this.page.fill(this.password,"admin123")
       await this.page.click(this.loginbutton) 
       

    }
    
}

module.exports=LoginPage;