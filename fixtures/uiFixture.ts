import { Home } from "../pages/orangeHrm/homePage.js";
import { Login } from "../pages/orangeHrm/login.js";
import {test as base} from '@playwright/test';
import  Recruitement  from "../pages/orangeHrm/recruitementPage.js";
import { TestDataManager } from "../utils/TestDataManager.js";
type  MyFixture = {
    loginPage:Login,
    homePage:Home,
    recruitementPage:Recruitement,
    loginData:any
}

export const test = base.extend<MyFixture>({
    loginPage: async({page,context},use)=>{
        await use(new Login(page,context));
    },
    homePage: async ({page,context},use)=>{
        await use(new Home(page,context));
    },
    recruitementPage: async ({page,context},use)=>{
        await use(new Recruitement(page,context));
    },
    loginData: async({},use:any)=>{
        const data =(key:string)=> TestDataManager.getData(key);
        await use(data);
    }
    
})
export {expect} from 'playwright/test';

// auth.setup.ts
// test('login as admin', async ({ page }) => {
//   await page.goto('/login');
//   await page.fill('#user', 'admin');
//   await page.fill('#pass', 'admin123');
//   await page.click('#login');

//   await page.context().storageState({ path: 'auth/admin.json' });
// });

// type MyFixtures = {
//   adminPage: Page;
//   userPage: Page;
// };

// export const test = base.extend<MyFixtures>({

//   adminPage: async ({ browser }, use) => {
//     const context = await browser.newContext({
//       storageState: 'auth/admin.json'
//     });
//     const page = await context.newPage();
//     await use(page);
//     await context.close();
//   },

//   userPage: async ({ browser }, use) => {
//     const context = await browser.newContext({
//       storageState: 'auth/user.json'
//     });
//     const page = await context.newPage();
//     await use(page);
//     await context.close();
//   }

// });
// projects: [
//   { name: 'admin', use: { storageState: 'auth/admin.json' } },
//   { name: 'user', use: { storageState: 'auth/user.json' } },
//   { name: 'no-auth' }
// ]
// type MyFixtures = {
//   rolePage: Page;
// };

// export const test = base.extend<MyFixtures>({
//   rolePage: async ({ browser }, use, testInfo) => {

//     const role = testInfo.project.name; // admin / user

//     const context = await browser.newContext({
//       storageState: `auth/${role}.json`
//     });

//     const page = await context.newPage();
//     await use(page);

//     await context.close();
//   }
// });

//worker fixture 
// fixtures.ts
// import { test as base, chromium } from '@playwright/test';

// type Fixtures = {
//   workerStorageState: string;
// };

// export const test = base.extend<Fixtures>({
//   workerStorageState: [async ({}, use) => {
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();

//     // 🔐 Perform login
//     await page.goto('https://example.com/login');
//     await page.fill('#username', 'user');
//     await page.fill('#password', 'password');
//     await page.click('#login');

//     // wait for successful login indicator
//     await page.waitForURL('**/dashboard');

//     // 💾 Save storage state
//     const storageStatePath = `storageState-${process.pid}.json`;
//     await context.storageState({ path: storageStatePath });

//     await browser.close();

//     // share with tests
//     await use(storageStatePath);
//   }, { scope: 'worker' }],
// });

// test file
// import { test } from './fixtures';

// test.use(({ workerStorageState }, use) => {
//   use({ storageState: workerStorageState });
// });

// test('dashboard test', async ({ page }) => {
//   await page.goto('/dashboard');
//   // already logged in 🚀
// });