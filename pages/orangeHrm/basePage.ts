import {
  expect,
  type BrowserContext,
  type Locator,
  type Page,
} from "@playwright/test";

export class BasePage {
  protected page: Page;
  protected context: BrowserContext;

  constructor(page: Page, context: BrowserContext) {
    this.context = context;
    this.page = page;
  }

  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
    expect(this.page).toHaveURL(url);
  }

  async click(locator: Locator) {
    await locator.waitFor({ state: "visible" });
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }

  async type(locator: Locator, input: string) {
    await locator.waitFor({ state: "visible" });
    await locator.fill(input);
  }

  async waitForApiResponse(endpoint: string, statusCode: number): Promise<any> {
    return await this.page.waitForResponse(
      (resp) => resp.url().includes(endpoint) && resp.status() === statusCode,
    );
  }
  async getText(locator: Locator) {
    await locator.waitFor({ state: "visible" });
    const allName = await locator.allInnerTexts();
    return await locator.textContent();
  }

  async scrollUntilVisible(
    locator: Locator,
    direction: "up" | "down",
    maxRetries: number = 10,
  ) {
    let avgScrollAmount: number = 300;
    let retry: number = 0;
    while (retry < maxRetries) {
      if (await locator.isVisible()) {
        await locator.scrollIntoViewIfNeeded();
        return;
      } else if (direction === "down") {
        await this.page.mouse.wheel(0, avgScrollAmount);
      } else {
        await this.page.mouse.wheel(0, -avgScrollAmount);
      }
      await this.page.waitForTimeout(500);
      retry++;
    }
    await expect(locator).toBeVisible({ timeout: 5000 });
  }

  async selectByVisibileText(locator: Locator, selectValue: string) {
    await locator.waitFor({ state: "visible" });
    await locator.selectOption({ label:selectValue });
  }

  async handleAlert(action: "accept" | "dismiss", inputString?: string) {
    this.page.once("dialog", async (dialog) => {
      console.log(`Dialog message ${dialog.message()}`);
      if (action === "accept") {
        await dialog.accept(inputString);
      } else {
        await dialog.dismiss();
      }
    });
  }

  //switch to tabs based on title
  async switchToTabBasedOnTitle(expectedTitle: string) {
    const pages = this.context.pages();
    for (let everypage of pages) {
      if ((await everypage.title()) === expectedTitle) {
        await everypage.bringToFront();
      }
    }
  }

  //switch to child window
  async switchToChildWindow(locator: Locator) {
    const [childPages] = await Promise.all([
      this.page.context().waitForEvent("page"),
      locator.click(),
    ]);
    await childPages.bringToFront();
  }

  async verifyUrl(urlContains: string) {
    const url = this.page.url();
    // expect(url).toContain(urlContains);
    await expect(this.page).toHaveURL(new RegExp(urlContains));
  }

  async verifyTextContain(locator: Locator, expectedValue: string) {
    const actualValue = await locator.textContent();
    // expect(actualValue).toContain(expectedValue);
    await expect(locator).toContainText(expectedValue);
  }

  async verifyTextEqual(locator: Locator, expectedValue: string) {
    const actualValue = await locator.textContent();
    expect(actualValue).toBe(expectedValue);
  }

  async navigateForward() {
    await this.page.goForward();
  }

  async navigateBackward() {
    await this.page.goBack();
  }
  async reloadPage() {
    await this.page.reload();
  }

  async uploadFiles(locator: Locator, path: string) {
    await locator.setInputFiles(path);
  }

  async hoverOverElement(locator: Locator) {
    await locator.hover();
  }

  async takeScreenshot(locator: Locator) {
    await locator.screenshot({ path: "element.png" });
  }

  async waitForElement(
    locator: Locator,
    state: "attached" | "visible" | "detached" | "hidden",
  ) {
    await locator.waitFor({ state: state });
    await expect(locator).toBeVisible({ visible: false });
  }

  async mockApiResponse(endpoint: string, status: number, body: any) {
    await this.page.route(`**${endpoint}`, async (route) => {
      await route.fulfill({
        contentType: "application/json",
        body: JSON.stringify(body),
        status: status,
      });
    });
  }

  async verifyDownloadFile(locator: Locator) {
    const [downloads] = await Promise.all([
      this.page.waitForEvent("download"),
      locator.click(),
    ]);
    const path = await downloads.path();
    expect(path).not.toBeNull();
  }

  // utils/retryHelper.ts
  async retry<T>(
    action: () => Promise<T>,
    maxRetries: number = 3,
    delayMs: number = 1000,
  ): Promise<T> {
    let lastError: any;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Attempt ${attempt}`);
        return await action();
      } catch (error) {
        lastError = error;
        console.warn(`Retry ${attempt} failed`);

        if (attempt < maxRetries) {
          await new Promise((res) => setTimeout(res, delayMs));
        }
      }
    }

    throw lastError;
  }

//   import { Page } from '@playwright/test';
// import { BasePage } from './BasePage';

// export class LoginPage extends BasePage {
//   constructor(private page: Page) {
//     super();
//   }

//   async login() {
//     await this.retry(async () => {
//       await this.page.goto('https://example.com');
//       await this.page.fill('#username', 'user');
//       await this.page.fill('#password', 'pass');
//       await this.page.click('#login');
//     });
//   }
// }
}
