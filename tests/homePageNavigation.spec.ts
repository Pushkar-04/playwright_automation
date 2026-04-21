import  {expect, test} from '../fixtures/uiFixture.js'
test.describe('Validate All home page navigation by quick links', ()=>{
    test.beforeEach('test setup done',async({loginPage})=>{
        await loginPage.navigate("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await loginPage.loginWithCredential("Admin","admin123");
    })

    test('Verify admin link', async({homePage})=>{
        await homePage.click(homePage.linkAdmin);
        await homePage.verifyUrl("admin");
        await homePage.verifyTextContain(homePage.header,"Admin");
    })

        test('Verify Leave link', async({homePage})=>{
        await homePage.click(homePage.linkLeave);
        await homePage.verifyUrl("leave");
        await homePage.verifyTextContain(homePage.header,"Leave");
        // await expect(homePage.header).to
    })
})