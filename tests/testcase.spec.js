const { test, expect } = require('@playwright/test');

test("my first test", async ({ page }) => {
  expect(10).toBe(10);
});


test("my second test", async ({ page }) => {
  expect(11).toBe(10); // ❌ This will fail
});

test("my second_b test", async ({ page }) => {
  expect(11).toBe(10); // ❌ This will fail
});

test("my third case", async ({ page }) => {
  expect(20).toBe(20);
});

test.only("my fourth case", async ({ page }) => {
  expect("Ankit kumar").toContain("Ankit");
});

test("my fifth case", async ({ page }) => {
  expect("Ankit kumar".includes("kumar")).toBeTruthy();
});

test("Verify page title", async ({ page }) => {
  await page.goto("https://google.com");
  const title = await page.title();
  console.log("Title is: " + title);
  await expect(page).toHaveTitle(/Google/);
});