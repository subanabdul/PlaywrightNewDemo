const {test,expect, mergeExpects}= require('@playwright/test')

test("My First test", async function({page}){
   
    expect(12).toBe(12)

})
test("My Second test", async function({page}){

    expect("Abdul Suban").toContain("Abdul")

})
test.skip("My Third test", async function({page}){

    expect(101).toBe(100)

})

test("My fourth test", async function({page}){

    expect(100).toBe(100)
    expect(true).toBeTruthy()
    expect(false).toBeFalsy()
    expect("Abdul Suban".includes("Suban")).toBeTruthy()

})
