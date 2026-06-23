const {expect}=require('@playwright/test')

class BuyPage{
    constructor(page){
        this.page=page
        this.enrollbutton="//button[text()='Enroll Now']"
        this.popupenrollbutton="//button[text()='Enroll Now' and @class='action-btn']"
        this.popupcancelbutton="//button[text()='Cancel']"
    }

    async enrollnow(){
        await this.page.locator(this.enrollbutton).click()
    }

    async popupenrollnow(){
        await this.page.locator(this.popupenrollbutton).click()
    }

    async cancelbutton(){
        await this.page.locator(this.popupcancelbutton).click()
    }
}
module.exports=BuyPage