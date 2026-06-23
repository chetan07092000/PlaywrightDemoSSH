const{test,expect}= require("@playwright/test")

test("working with load state",async ({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.locator("//a[@class='subLink']").click()
    await page.waitForLoadState("networkidle")      // wait for the network to be idle (no more network requests for at least 500ms)
    const count=await page.locator("//input[@type='checkbox']").count()
    console.log(count)
    expect(count).toBe(8)

    const hobbies_count=await page.locator("//select[@id='hobbies']//option").count()
    expect(hobbies_count).toBe(6)
})