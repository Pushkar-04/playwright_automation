import { randomInt } from 'crypto';
import  {expect, test} from '../fixtures/uiFixture.js'
import { hrmBaseUrl, hrmPasswordEncrypted, hrmUsername } from '../constants/constant.js';
import { decrypt } from '../utils/cryptoUtils.js';
test.describe('Validate All home page navigation by quick links', ()=>{
    test.beforeEach('test setup done',async({loginPage,homePage})=>{
        const decryptedPassword = decrypt(hrmPasswordEncrypted);
        await loginPage.navigate(hrmBaseUrl);
        await loginPage.loginWithCredential(hrmUsername, decryptedPassword);
        await homePage.click(homePage.linkRecruitement);
        await homePage.verifyUrl("recruitment");
        await homePage.verifyTextContain(homePage.header,"Recruitment");
    })

    test('@smoke Add & verify Vacancies', async({recruitementPage})=>{
        await recruitementPage.click(recruitementPage.linkVacancies);
        await recruitementPage.click(recruitementPage.buttonAdd);
        const vacancyName = "pushkar"+randomInt(1000);
        await recruitementPage.enterRequirementDetails(vacancyName,"QA Lead");
        await recruitementPage.verifyRecruitmentDetails(vacancyName,"QA Lead",true);
    });

    test('@smoke Add & verify Candidate',async({recruitementPage})=>{
        await recruitementPage.click(recruitementPage.linkCandidates);
        await recruitementPage.click(recruitementPage.buttonAdd);
        await recruitementPage.addCandidate("yza","x","Senior QA Lead","2025-09-07");
        await recruitementPage.verifyCandidateDetails("yza","x","Senior QA Lead","2025-07-09");
    })
    test('@smoke Verify  Filter Candidate  by status', async({recruitementPage})=>{
        await recruitementPage.click(recruitementPage.linkCandidates);
        await recruitementPage.verifyStatusFilter("Application Initiated");
    })
        test('@smoke Verify  Filter Candidate  by Vacancy', async({recruitementPage})=>{
        await recruitementPage.click(recruitementPage.linkCandidates);
        await recruitementPage.verifyVacancyFilter("Senior QA Lead");
    })
});