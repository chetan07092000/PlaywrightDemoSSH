const {test,expect} =require('@playwright/test')

test("Select Values From Dropdown",async ({ page }) => {
    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.locator("#state").selectOption({label:"Goa"})
    await page.waitForTimeout(1000)
    await page.locator("#state").selectOption({value:"Tamil Nadu"})
    await page.waitForTimeout(1000)
    await page.locator("#state").selectOption({index:5})
    await page.waitForTimeout(1000)
    // preference wise always give priority to 
    // 1)label
    // 2)value
    // 3)index

    console.log(await page.locator("#state").textContent())
    const value=await page.locator("#state").textContent()

    await expect(value.includes("Jammu and Kashmir")).toBeTruthy()
    // await expect(value.includes("Chetan")).toBeTruthy()

    let state=await page.$("#state")
    let allelements=await state.$$("option")

    for(let i=0; i<allelements.length; i++){
        let final_val= await allelements[i+1].textContent()
        console.log("Value of option "+[i+1]+" is "+final_val)
        if(final_val.includes("Madhya Pradesh")){
            console.log("Found you! Madhya Pradesh")
            break
        }
    }
    

    // to select multiple values from dropdown
    await page.locator("#hobbies").selectOption(['Dancing','Swimming'])
    await page.waitForTimeout(2000)
    
})