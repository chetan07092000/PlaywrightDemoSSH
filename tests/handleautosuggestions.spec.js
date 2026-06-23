// const {test,expect}= require('@playwright/test')

// test("Verify application title using keyboard",async ({page})=>{
//     await page.goto("https://www.google.com")
//     await page.locator("textarea[autofocus][title='Search']").type("Chetan Banait")
//     await page.waitForSelector("//li[@class='sbct']")
//     await page.keyboard.press("ArrowDown")
//     await page.keyboard.press("ArrowDown")
//     await page.keyboard.press("Enter")
// })

// test.only("Verify application title using loop",async ({page})=>{
//     await page.goto("https://www.google.com")
//     await page.locator("textarea[autofocus][title='Search']").type("Mukesh Otwani")
    
//     await page.waitForSelector("////ul[@role='listbox']", { state: 'visible' })
//     const values=await page.$$("//ul[@role='listbox']//div[@class='wM6W7d']//span", { state: 'visible' })
    
//     for(let i=0; i<values.length; i++){
//         const real_text=await values[i].textContent()
//         if(real_text.includes("youtube")){
//             await values[i].click()
//             break
//         }
//     } 
// })