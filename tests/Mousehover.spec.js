const{test,expect}= require("playwright/test")

test("Valid login",async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/login")
    await page.getByPlaceholder("Enter Email").type("admin@email.com")
    await page.getByPlaceholder("Enter Password").type("admin@123")
    await page.getByRole("button",{name:"Sign in"}).click()
    await page.locator("//div[@class='nav-menu-item-manage']").hover()
    await page.getByText("Manage Courses").click()
//     In Playwright, the hover() method lets you move the mouse over an element. It has some options you can pass in — like force, modifiers, and trial. Let’s look at each with examples:

// 1. force
// Normally, Playwright checks if the element is visible and ready before hovering.

// If you set force: true, it will hover even if the element is hidden or covered.

// js
// await page.locator('#hiddenButton').hover({ force: true });
// 👉 Use this only when you’re sure you want to bypass visibility checks.

// 2. modifiers
// Lets you simulate pressing keyboard keys (like Shift, Ctrl, Alt, Meta) while hovering.

// js
// await page.locator('#menuItem').hover({ modifiers: ['Shift'] });
// 👉 This means: hover over #menuItem while holding the Shift key.

// 3. trial
// If you set trial: true, Playwright will check if the hover is possible but won’t actually perform it.

// Useful for debugging or verifying selectors.

// js
// await page.locator('#button').hover({ trial: true });
// 👉 This won’t move the mouse; it just confirms Playwright could hover there.

// ✅ Full Example
// js
// ⚡ Quick takeaway:

// force → ignore visibility rules.

// modifiers → hover with keys pressed.

// trial → test if hover is possible, don’t actually do it.
    await page.locator('//span[text()="Manage"]').hover({
    force: true,              // hover even if hidden
    modifiers: ['Control'],   // hover while pressing Ctrl
    trial: false,              // actually perform the hover
    timeout: 5000              // wait up to 5 seconds for hover to succeed
    });
})