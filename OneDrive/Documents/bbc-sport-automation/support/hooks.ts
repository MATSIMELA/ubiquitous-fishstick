import { setDefaultTimeout, Before, After } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { ICustomWorld } from "./world";

// ⏱️ Give each step up to 60 seconds
setDefaultTimeout(60 * 1000);

Before(async function (this: ICustomWorld) {
  const headed = process.env.HEADED === "true";
  this.browser = await chromium.launch({ headless: !headed, slowMo: 150 });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
});

After(async function (this: ICustomWorld, scenario) {
  if (scenario.result?.status === "FAILED" && this.page) {
    await this.page.screenshot({
      path: `screenshots/failure_${Date.now()}.png`,
      fullPage: true,
    });
  }
  await this.page?.close();
  await this.browser?.close();
});
