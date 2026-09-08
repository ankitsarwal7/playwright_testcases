// const {test,expect} = require('@playwright/test')

//     test("Verify page title", async function({page}){
//       await page.goto("https://google.com")

//        const url = await page.url()

//        console.log("This is "+url)

//        expect(page).toHaveTitle(/Google/);
       
//     });



const { test, expect } = require('@playwright/test');

test("Verify page title", async ({ page }) => {
  await page.goto("https://google.com");

  const title = await page.title();
  console.log("Title is: " + title);

  await expect(page).toHaveTitle(/Google/);
});