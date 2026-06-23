const {test,expect} =require('@playwright/test')

test("Verify Application Title",async function({page}){
    await page.goto("http://google.com")
    await page.goto("http://www.google.com")
    await page.goto("www.google.com")
    const url=await page.url()
    console.log("Title is "+url)

    const title=await page.title()
    console.log("Title is "+title)
    await expect(page).toHaveTitle("Google")
    await expect(page).toHaveTitle("Yahoo")

})

test("Verify Youtube",async function({page}){

    await page.goto("https://www.youtube.com/")
    const url2=await page.url()
    console.log("The URL is "+url2)

    const title2=await page.title()
    console.log("Title is "+title2)
    await expect(page).toHaveTitle("YouTube")
    await expect(page).toHaveTitle("youTube")

})