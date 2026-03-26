import { test, expect } from "@playwright/test";
test("Verify that home page title should be correct", async ({ page }) => {
  // 1. open the page
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  // 2. verify title
  await expect(page).toHaveTitle("CURA Healthcare Service");
  // 3. verify header as a title
  await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
});

test.only("Should demo locators", async ({page}) => {

    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    let makeAppbtn = page.getByRole("link", { name: "Invalid locator"})

    await makeAppbtn.click();

    await page.getByRole('heading', { name: 'We Care About Your Health' }).click();
})