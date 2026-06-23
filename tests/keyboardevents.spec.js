const{test,expect}= require('@playwright/test')

test("Keyboard events in playwright",async function({page}){
    await page.goto("https://www.google.com/")
    await page.locator("textarea[role='combobox']").focus()
    await page.locator("textarea[role='combobox']").type("Chetan Banait")
    // await page.keyboard.press("Enter")

    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Backspace")
    await page.keyboard.press("Control+V")
})

test("focus keyboard events",async function({page}){
    await page.goto("https://www.google.com/")
    await page.locator("textarea[role='combobox']").focus()
    await page.keyboard.type("Chetan Banait!")
    await page.keyboard.press("ArrowLeft")
    // await page.keyboard.press("Shift+Control+ArrowLeft")
    await page.keyboard.down("Shift")
    for(let i=0;i<7;i++){
        await page.keyboard.press("ArrowLeft")
    }
    await page.keyboard.up("Shift")
    await page.keyboard.press("Backspace")
})