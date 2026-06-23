const {test,expect}=require('@playwright/test')
const LoginPage=require('../pages/homepage')
const LogoutPage=require('../pages/logedinpage')
const BuyPage=require('../pages/buy')

const testdata_vars= JSON.parse(JSON.stringify(require("../testdata.json")))

test("Login to application using POM",async ({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    const buypage=new BuyPage(page)
    const homepage=new LoginPage(page)
    const logedinpage=new LogoutPage(page)

    await homepage.loginapplication(testdata_vars.username,testdata_vars.password)
    await logedinpage.verifylogin()
    await logedinpage.addtocartbtn(1)
    await logedinpage.addtocartbtn(2)
    await logedinpage.addtocartbtn(4)
    await logedinpage.removefromcartbtn(2)
    await logedinpage.cartbtnclick()
    await buypage.enrollnow()
    await buypage.popupenrollnow()
    await buypage.cancelbutton()
    await logedinpage.logoutapplication()
    await homepage.verifylogout()

})