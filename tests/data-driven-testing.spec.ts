import { test, expect } from '@playwright/test';

//create array of Objects to store the test data

[
{username: "12", errorMessage: "username is too short (minimum is 3 characters)", isErrorDisplayed: true},
{username: "123", errorMessage: "username", isErrorDisplayed: false},
{username: "12345678901234567890", errorMessage: "username", isErrorDisplayed: false},
{username: "123456789012345678901", errorMessage: "username is too long (maximum is 20 characters)", isErrorDisplayed: true},
].forEach(({username, errorMessage, isErrorDisplayed}) => {

test(`Error Message testing using Data Driven Approach ${username}`, async ({page}) =>{
await page.goto('https://conduit.bondaracademy.com/register');
await page.getByRole('textbox', {name:'Username'}).fill(username);
await page.getByRole('textbox', {name:'Email'}).fill("12");
await page.getByRole('textbox', {name:'Password'}).fill("Password@2026");
await page.getByRole('button', {name:'Sign up'}).click();

if (isErrorDisplayed) {
  await expect(page.locator('.error-messages')).toContainText(errorMessage);
} else {
  await expect(page.locator('.error-messages')).not.toContainText(errorMessage);
}
})
})

// test('Error Message Testing @smoke', async ({ page }) => {
//   await page.goto('https://conduit.bondaracademy.com/register');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Conduit/);
// });

