const {expect}=require('@playwright/test')

class LoginPage{
    constructor(page){
        this.page=page
        this.username="#email1"
        this.password="#password1"
        this.loginbutton="//button[text()='Sign in']"
    }

    async loginapplication(user,pass){
        await this.page.locator(this.username).type(user,{delay:50})
        await this.page.locator(this.password).type(pass,{delay:50})
        await this.page.locator(this.loginbutton).click()
    }

    async verifylogout(){
        await expect(this.page.locator(this.loginbutton)).toBeVisible()
    }

}
module.exports=LoginPage;