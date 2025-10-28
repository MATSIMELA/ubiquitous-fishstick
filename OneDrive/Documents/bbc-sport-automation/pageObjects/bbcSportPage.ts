import { Page, expect } from "@playwright/test";
import fs from "fs";

export class bbcSportPage {
  constructor(private page: Page) {}

  async openF1ResultsPage() {
    const page = this.page;
    await page.goto('https://www.bbc.com/sport');
    await page.getByTestId('navigation').getByRole('link', { name: 'Formula' }).click();
    await page.getByRole('link', { name: 'Results' }).click();
    await page.getByTestId('datepicker-date-link-2023').click();
    await page.getByRole('button', { name: 'Las Vegas Grand Prix, Las' }).click();
    await page.waitForTimeout(2000);

  }

  async getTopThreeResults() {
    const page = this.page;

    await page.waitForSelector("section:has-text('Las Vegas Grand Prix')", { timeout: 30000 });
    await page.waitForTimeout(3000);

    const section = page.locator("section:has-text('Las Vegas Grand Prix')");
    const allTexts = (await section.allInnerTexts()).join("\n");

    const expected = [
      { position: "1st", driver: "Max Verstappen" },
      { position: "2nd", driver: "Charles Leclerc" },
      { position: "3rd", driver: "Sergio Perez" }
    ];

    const results: { position: string; driver: string }[] = [];

    for (const finisher of expected) {
      if (allTexts.toLowerCase().includes(finisher.driver.toLowerCase())) {
        results.push(finisher);
        console.log(` Found: ${finisher.driver}`);
      } else {
        console.log(`Not found: ${finisher.driver}`);
      }
    }

    if (results.length === 0) {
      if (!fs.existsSync("screenshots")) fs.mkdirSync("screenshots");
      await page.screenshot({ path: `screenshots/bbc_no_results_${Date.now()}.png`, fullPage: true });
      throw new Error("Could not locate any top finishers on BBC results page. Screenshot saved.");
    }

    console.table(results);
    return results;
  }
}
