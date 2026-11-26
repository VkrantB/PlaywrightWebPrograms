import{test,expect} from '@playwright/test';
// import * as XLSX from 'xlsx';
// // @ts-ignore Node.js type definitions are not configured in this project.
// import * as path from 'path';
// // @ts-ignore Node.js type definitions are not configured in this project.
// import { fileURLToPath } from 'url';


// const __dirname = path.dirname(fileURLToPath(import.meta.url));
// const userDataFilePath = path.join(__dirname, '../data/UserData.xlsx');



test('Reading Excel Data', async ({ page }) => {
// const workbook = XLSX.readFile(path.resolve(__dirname, '../data/excelData.xlsx'));
// const worksheet = workbook.Sheets[workbook.SheetNames[0]];
// const xlsToJson = XLSX.utils.sheet_to_json(worksheet);
// console.log('Excel Data:', xlsToJson);

    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByRole('link', {name:'Sign in'}).click();
    await page.getByRole('textbox', {name:'Email'}).fill("tester2@net.com");
    await page.getByRole('textbox', {name:'Password'}).fill("Password@2026");
    await page.getByRole('button', {name:'Sign in'}).click();

  await page.locator('.user-pic').click();
 // expect(page.url()).toContain('https://conduit.bondaracademy.com/profile/Lone2');

  await page.getByRole('link', { name: 'Edit Profile Settings' }).click();
  await page.getByPlaceholder('Short bio about you').fill("I am a software tester with 5 years of experience in manual and automation testing.");
  await page.getByRole('button', { name: 'Update Settings' }).click();

  await page.getByRole('link', { name: 'Home' }).click();
//expect(page.url()).toBe('https://conduit.bondaracademy.com/');


}); 