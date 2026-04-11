const {test,expect} = require('@playwright/test')

    test("my first test", async function({page}){
      expect(10).toBe(10);
    })

    test(" my second test ", async function({page}) {
        expect(11).toBe(10);
    })
    
    test ("my third case ", async function({page}) {
        expect(20).toBe(20);
    })
    test.only ("my fourth case", async function({page}) {
        expect("Ankit kumar").toContain("Ankit")
    })
    
    test("my fifth case" ,async function ({page}){
        expect("Ankit kumar".includes("kumar")).toBeTruthy()
    } )