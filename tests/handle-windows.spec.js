const{test,expect}= require("@playwright/test")

test("Working with multiple tabs",async ({browser})=>{          //browser is used to create multiple tabs in the same browser instance
        const context=await browser.newContext()                      // context is used to create multiple tabs in the same browser instance(like a seperate env where you can interact)       
        const page=await context.newPage();
        await page.goto("https://freelance-learn-automation.vercel.app/login")
        
        const [newPage]=await Promise.all(
            [
                context.waitForEvent("page"),       // wait for the new page to open
                page.locator("(//a[contains(@href,'facebook')])[1]").click()
            ]
        )
        await newPage.locator("//input[@type='text']").type("rockledgger@gmail.com",{delay:100})
        await newPage.locator("(//input[@name='pass'])[2]").type("aatsala valikum",{delay:100})
        await newPage.close()

        await page.locator("//input[@name='email1']").type("chupkar@gmail.com",{delay:100})
        await page.locator("//input[@name='password1']").type("ohayo gozaimasu",{delay:100})
        await page.close()

    })