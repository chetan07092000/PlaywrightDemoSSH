const {test,expect}=require("@playwright/test")

// test.use({viewport:{width:30000,height:2000}})

test('Valid login',async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)
    await page.getByPlaceholder("Username").type("Admin",{delay:200})
    await page.locator("input[name='password']").type("admin1234",{delay:50})
    await page.locator("//button[contains(@class,'orangehrm-login-button')]").click()
    await page.waitForTimeout(3000)
    await expect(page).toHaveTitle("OrangeHRM");
    await expect(page).toHaveURL(/dashboard/);

    await page.getByAltText("profile picture").first().click()
    await page.getByText("Logout").click()
    await expect(page).toHaveURL(/login/)
})


const testdata_vars= JSON.parse(JSON.stringify(require("../testdata.json")))

test("login to application",async ({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.getByPlaceholder("Enter Email").type(testdata_vars.username,{delay:50})
    await page.getByPlaceholder("Enter Password").type(testdata_vars.password,{delay:50})
    
    await page.getByText("New user? Signup").click()
    await page.getByPlaceholder("Name").type(testdata_vars.name,{delay:50})
    await page.getByPlaceholder("Email").type(testdata_vars.username,{delay:50})
    await page.getByPlaceholder("Password").type(testdata_vars.password,{delay:50})

    const interest_count=await page.$$("//label[@class='interest']")
    for (let index = 0; index < interest_count.length; index++) {
        const text_interest=(await interest_count[index].textContent()).trim()
        // console.log(text_interest)
        if (testdata_vars.interests.includes(text_interest)) {
            // console.log("trigger")
            let actual_locator=await interest_count[index].getAttribute("for")
            await page.locator(`//input[@name='${actual_locator}']`).click()
        }
    }
 
    await page.locator("//input[@value='Female']").click()

    let state=await page.$("#state")
    console.log("state start")
    console.log(state)
    console.log("state end")
    let state_elements=await state.$$("#option")
    console.log("state_elements start")
    console.log(state_elements)
    console.log("state_elements end")
    await page.locator(`#state`).click()
    // console.log(testdata_vars.state)
    await page.waitForLoadState("networkidle")
    await page.locator(`#state`).selectOption(`${testdata_vars.state}`)

    await page.locator("#hobbies").selectOption([`${testdata_vars.hobbies[0]}`,`${testdata_vars.hobbies[1]}`,`${testdata_vars.hobbies[2]}`])
})