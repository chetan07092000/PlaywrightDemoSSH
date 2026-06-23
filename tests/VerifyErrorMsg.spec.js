const {test,expect}=require("@playwright/test")

test("Verify Error message",async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)
    await page.getByPlaceholder("Username").type("Admin")
    await page.getByPlaceholder("Password").type("chetan")
    await page.locator("//button[contains(@class,'orangehrm-login-button')]").click()
    // const ErrorMessage=await page.getByText("Invalid credentials").textContent()
    const ErrorMessage=await page.locator("//p[contains(@class,'alert-content-text')]").textContent()
    console.log("The error message is "+ErrorMessage)
    expect(ErrorMessage.includes("Invalid")).toBeTruthy()
    // expect(ErrorMessage.includes("Error")).toBeTruthy()
    expect(ErrorMessage==="Invalid credentials").toBeTruthy()
    // expect(ErrorMessage==="Invalid credential").toBeTruthy()

})