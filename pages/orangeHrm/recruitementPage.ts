import { Page, BrowserContext, Locator, expect } from "@playwright/test";
import { BasePage } from "./basePage.js";
import { randomInt } from "crypto";
// import { randomInt } from "node:crypto";

export default class Recruitement extends BasePage {
  readonly linkCandidates: Locator;
  readonly linkVacancies: Locator;

  readonly buttonAdd: Locator;
  readonly buttonReset: Locator;
  readonly buttonSearch: Locator;

  readonly inputVacancyName: Locator;
  readonly selectJobTitle: Locator;
  readonly inputHiringManager: Locator;
  readonly buttonSave: Locator;
  readonly buttonCancel: Locator;

  readonly recruitmentDetailsTable: Locator;
  readonly recruitmentDetailsTableBody: Locator;
  readonly buttonYesDelete: Locator;
  readonly vacancyTitle: Locator;

  //Add candidate
  readonly inputCandidateFirstName: Locator;
  readonly inputCandidateLastName: Locator;
  readonly candidateVacancy: Locator;
  readonly inputCandidateEmail: Locator;
  readonly candidateDateOfApplication: Locator;
  readonly applicationStageTitle: Locator;

  //filter candidate
  readonly statusFilter: Locator;
  readonly hiringManagerFilter: Locator;
  readonly vacancyFilter:Locator;
  readonly candidateNameFilter: Locator;
  readonly dateFromFilter: Locator;
  readonly dateToFilter: Locator;
  readonly labelRecorFound:Locator;


  constructor(page: Page, context: BrowserContext) {
    super(page, context);
    this.linkCandidates = this.page.getByRole("link", { name: "Candidates" });
    this.linkVacancies = this.page.getByRole("link", { name: "Vacancies" });
    this.buttonAdd = this.page.getByRole("button", { name: "Add" });
    this.buttonReset = this.page.getByRole("button", { name: "Reset" });
    this.buttonSearch = this.page.getByRole("button", { name: "Search" });
    this.inputVacancyName = this.page.locator(
      'div:has(> label:text-is("Vacancy Name")) + div input',
    );
    this.selectJobTitle = this.page.locator(".oxd-select-wrapper");
    this.buttonSave = this.page.getByRole("button", { name: "Save" });
    this.buttonCancel = this.page.getByRole("button", { name: "Cancel" });
    this.inputHiringManager = this.page.locator(".oxd-autocomplete-wrapper");
    this.recruitmentDetailsTable = this.page.locator(".oxd-table");
    this.recruitmentDetailsTableBody = this.page.locator(".oxd-table-body");
    this.buttonYesDelete = this.page.getByText(" Yes, Delete ");
    this.vacancyTitle = this.page.locator(
      ".orangehrm-main-title:has-text('Vacancy')",
    );

    //Add Candidate
    this.inputCandidateFirstName = this.page.getByPlaceholder("First Name");
    this.inputCandidateLastName = this.page.getByPlaceholder("Last Name");
    this.candidateVacancy = this.page.locator(".oxd-select-text-input");
    this.inputCandidateEmail = this.page
      .locator('input:below(:text("Email"))')
      .first();
    this.candidateDateOfApplication = this.page.locator(".oxd-date-input");
    this.applicationStageTitle = this.page.locator(
      ".orangehrm-main-title:has-text('Application Stage')",
    );

    //filter candidate
    this.statusFilter = this.page
      .locator(".oxd-input-group", { hasText: "Status"})
      .locator(".oxd-select-text");
    this.vacancyFilter = this.page
      .locator(".oxd-input-group", { hasText: "Vacancy"})
      .locator(".oxd-select-text");
    this.hiringManagerFilter = this.page
      .locator(".oxd-input-group", { hasText: "Hiring Manager" })
      .locator(".oxd-select-text");
    this.candidateNameFilter = this.page
      .locator(".oxd-input-group", { hasText: "Candidate Name" })
      .locator(".oxd-autocomplete-text");
    this.dateFromFilter = this.page.locator("input[placeholder='From']");
    this.dateToFilter = this.page.locator("input[placeholder='To']");
    this.labelRecorFound = this.page.locator(".oxd-text--span",{hasText:'Records'})
  }

  async enterRequirementDetails(
    vacancyName: string,
    jobtilte: string,
    isActive: boolean = true,
  ) {
    await this.type(this.inputVacancyName, vacancyName);
    await this.click(this.selectJobTitle);
    const jobTitle: Locator = this.page.getByText(jobtilte);
    await this.scrollUntilVisible(jobTitle, "down");
    await jobTitle.click();
    await this.click(this.inputHiringManager);
    await this.inputHiringManager.pressSequentially("Peter", { delay: 300 });
    const hiringManager: Locator = this.page.getByText("Peter Mac Anderson");

    await hiringManager.waitFor({ state: "visible", timeout: 10000 });
    await hiringManager.click();
    await this.scrollUntilVisible(this.buttonSave, "down");
    await this.click(this.buttonSave);
    await expect(this.vacancyTitle).toContainText("Edit");
  }

  async verifyRecruitmentDetails(
    vacancyName: string,
    jobtitle: string,
    isActive: boolean,
  ) {
    await this.click(this.linkVacancies);
    await this.recruitmentDetailsTableBody.waitFor({ state: "visible" });
    await this.recruitmentDetailsTableBody.scrollIntoViewIfNeeded();
    const rows = await this.recruitmentDetailsTableBody
      .locator(".oxd-table-card")
      .all();
    for (let eachRows of rows) {
      const allColumn = eachRows.locator(".oxd-table-cell");

      const actualVacancyName = await allColumn.nth(1).textContent();
      console.log(actualVacancyName);
      if (actualVacancyName === vacancyName) {
        const actualJobTitle = await allColumn.nth(2).textContent();
        const actualIsActive = await allColumn.nth(4).textContent();
        expect(actualJobTitle).toBe(jobtitle);
        expect(actualIsActive).toBe("Active");
        const deleteLocator = allColumn.nth(5).locator(".bi-trash");
        await deleteLocator.click();
        await this.click(this.buttonYesDelete);
        break;
      }
    }
  }

  async verifyCandidateDetails(
    firstName: string,
    lastName: string,
    vacancy: string,
    dateOfApplication: string,
  ) {
    await this.click(this.linkCandidates);
    await this.recruitmentDetailsTableBody.waitFor({ state: "visible" });
    await this.recruitmentDetailsTableBody.scrollIntoViewIfNeeded();
    const rows = await this.recruitmentDetailsTableBody
      .locator(".oxd-table-card")
      .all();
    const name = firstName + "  " + lastName;
    for (let eachRows of rows) {
      const allColumn = eachRows.locator(".oxd-table-cell");

      const actualCandidateName = await allColumn.nth(2).textContent();
      console.log(actualCandidateName);
      if (actualCandidateName === name) {
        const actualVacancy = await allColumn.nth(1).textContent();
        const actualDateOfApplication = await allColumn.nth(4).textContent();
        expect(actualVacancy).toBe(vacancy);
        expect(actualDateOfApplication).toBe(dateOfApplication);
        const deleteLocator = allColumn.nth(6).locator(".bi-trash");
        await deleteLocator.click();
        await this.click(this.buttonYesDelete);
        return;
      }
    }
    expect(true).toBeFalsy();
  }

  async addCandidate(
    firstName: string,
    lastName: string,
    vacancy: string,
    dateOfApplication: string,
  ) {
    const randomNumber = randomInt(1000);
    const firstNameInput = firstName.toLowerCase() + randomNumber;
    await this.type(this.inputCandidateFirstName, firstName);
    await this.type(this.inputCandidateLastName, lastName);
    await this.type(
      this.inputCandidateEmail,
      firstNameInput + lastName.toLowerCase() + "@gmail.com",
    );
    await this.click(this.candidateVacancy);
    const vacancyInput: Locator = this.page.getByText(vacancy);
    await this.scrollUntilVisible(vacancyInput, "down");
    await vacancyInput.click();
    await this.enterDateOfApplication(dateOfApplication);
    await this.click(this.buttonSave);
    await expect(this.applicationStageTitle).toBeVisible();
  }

  async enterDateOfApplication(inputDate: string) {
    const [year, monthNum, day] = inputDate.split("-");
    const date = new Date(2026, Number(monthNum) - 1);
    // Get month name and ensure first letter is Capitalized for the UI match
    let monthName = date.toLocaleString("default", { month: "long" });
    monthName = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    // 1. Open Calendar
    await this.candidateDateOfApplication.click();

    // 2. Handle Month
    await this.page.locator(".oxd-calendar-selector-month").click();
    const monthOption = this.page
      .locator(".oxd-calendar-dropdown--option")
      .filter({ hasText: monthName });
    await monthOption.scrollIntoViewIfNeeded(); // Native Playwright scroll is safer here
    await monthOption.click();

    // 3. Handle Year
    await this.page.locator(".oxd-calendar-selector-year").click();
    const yearOption = this.page
      .locator(".oxd-calendar-dropdown--option")
      .filter({ hasText: year });
    await yearOption.scrollIntoViewIfNeeded();
    await yearOption.click();

    // 4. Select Day
    const formattedDay = Number(day) < 10 ? day.charAt(1) : day;
    const daySelector = this.page
      .locator(".oxd-calendar-date")
      .filter({ hasText: new RegExp(`^${formattedDay}$`) });
    await daySelector.click();
  }

  async verifyStatusFilter(inputStatus:string){
   
    await this.click(this.statusFilter);
    const status = this.page.getByRole('option',{name:inputStatus});
    await status.scrollIntoViewIfNeeded();
    await this.click(status);
    await this.click(this.buttonSearch);
    await expect(this.labelRecorFound).toBeVisible();

    await this.recruitmentDetailsTableBody.waitFor({ state: "visible" });
    await this.recruitmentDetailsTableBody.scrollIntoViewIfNeeded();
    const rows = await this.recruitmentDetailsTableBody
      .locator(".oxd-table-card")
      .all();
        for (let eachRows of rows) {
      const allColumn = eachRows.locator(".oxd-table-cell");

      const actualStatus = await allColumn.nth(5).textContent();
      console.log(actualStatus);
      expect(actualStatus).toBe(inputStatus);
    }
    await this.click(this.buttonReset);
  }

  async verifyVacancyFilter(vacancyName:string){
    await this.click(this.vacancyFilter);
    const vacancy = this.page.getByRole('option',{name:vacancyName});
    await vacancy.scrollIntoViewIfNeeded();
    await this.click(vacancy);
    await this.click(this.buttonSearch);
    await expect(this.labelRecorFound).toBeVisible();

    await this.recruitmentDetailsTableBody.waitFor({ state: "visible" });
    await this.recruitmentDetailsTableBody.scrollIntoViewIfNeeded();
    const rows = await this.recruitmentDetailsTableBody.locator(".oxd-table-card").all();
    let found = false;
    for (let eachRow of rows) {
        const allColumn = eachRow.locator(".oxd-table-cell");
        const actualVacancy = (await allColumn.nth(1).textContent())?.trim();
        if (actualVacancy === vacancyName) {
            found = true;
            break;
        }
    }
    expect(found).toBe(true)
    await this.click(this.buttonReset);
  }
}
