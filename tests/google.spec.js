const {test,expect} = require('@playwright/test')

    test("Verify page title", async function({page}){
      await page.goto("https://google.com")

       const url = await page.url()

       console.log("This is "+url)

       expect(page).toHaveTitle(/Google);
       
    });
