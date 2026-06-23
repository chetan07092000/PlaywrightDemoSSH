const{test,expect}= require('@playwright/test')

test("Verify file upload",async function({page}){
    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("//input[@name='file']").setInputFiles("./uploads/tayade.png")
    await page.locator("//input[@value='Upload']").click()
    await expect(page.locator("//h3")).toHaveText("File Uploaded!")
})