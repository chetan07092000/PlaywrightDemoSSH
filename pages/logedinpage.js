const {expect}=require('@playwright/test')

class LogoutPage{
    constructor(page){
        this.page=page
        this.manage="//span[text()='Manage']"
        this.menu="//img[@alt='menu']"
        this.logout="//button[text()='Sign out']"
        this.addtocart="(//button[contains(text(),'Add to Cart')])"
        this.removefromcart="(//button[contains(text(),'Remove from Cart')])"
        this.cartbtn="//button[text()='Cart']"
    }

    async verifylogin(){
        await expect(this.page.locator(this.manage)).toBeVisible()
    }

    async logoutapplication(){
        await this.page.locator(this.menu).click()
        await this.page.locator(this.logout).click()
    }

    async addtocartbtn(count){
        await this.page.locator(this.addtocart).nth(count-1).click()
    }

    async removefromcartbtn(count){
        await this.page.locator(this.removefromcart).nth(count-1).click()
    }

    async cartbtnclick(){
        await this.page.locator(this.cartbtn).click()
    }
}
module.exports=LogoutPage;