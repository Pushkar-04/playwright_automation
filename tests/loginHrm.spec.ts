import { test } from '../fixtures/uiFixture.js';

test.describe('OrangeHrm login test', ()=>{
    test('TC-1 Login with credential', async ({loginPage})=>{
        await loginPage.navigate("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await loginPage.loginWithCredential("Admin","admin123");
        await loginPage.verifyUrl("dashboard");
    })
});
