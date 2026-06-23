const{test,expect} =require('@playwright/test')

test("My first test",async function({page}){

    expect(12).toBe(12)

})

test("My second test",async function({page}){
    
    expect(100).toBe(128)

})

test.skip("My third test",async function({page}){
    
    expect(12.23).toBe(12.23)
    
})

test("My fourth test",async function({page}){
    
    expect("The rock").toContain("rock")
    
})

// test.only("My fifth test",async function({page}){
//     expect("200").toContain("0")
// })

test("My sixth test",async function({page}){
    expect(true).toBeTruthy()
})

test("My seventh test",async function({page}){
    expect(false).toBeFalsy()
})

test("My eight test",async function({page}){
    expect("The rock".includes("The")).toBeTruthy()
})