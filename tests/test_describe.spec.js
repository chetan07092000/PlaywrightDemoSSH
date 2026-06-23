const{test,expect}=require('@playwright/test')
const testdata=JSON.parse(JSON.stringify(require("../testlogin.json")))

test.describe("Data driven login test",function(){

    for(const data of testdata){

        test.describe(`login with users ${data.id}`,function(){

            test('login to application',async({page})=>{
                await page.goto("https://freelance-learn-automation.vercel.app/login")
                await page.getByPlaceholder("Enter Email").type(data.username,{delay:50})
                await page.getByPlaceholder("Enter Password").type(data.password,{delay:50})
            })
        })
    }
})  