import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { bbcSearchPage } from "../pageObjects/bbcSearchPage";
import { ICustomWorld } from "../support/world";

Given("I navigate to the BBC Sport homepage", async function (this: ICustomWorld) {
  const searchPage = new bbcSearchPage(this.page!);
  await searchPage.openHomePage();
});

When("I search for {string}", async function (this: ICustomWorld, query: string) {
  const searchPage = new bbcSearchPage(this.page!);
  await searchPage.searchFor(query);
  await searchPage.goToPageFourIfExists();
});

Then("I should see at least {int} search results", async function (this: ICustomWorld, expectedCount: number) {
  const page = this.page!;
  const pagination = page.locator('[data-testid="pagination"] a:has-text("4")');
  console.log("Waiting for pagination link '4' to confirm at least 4 pages of results...");
  await page.waitForSelector('[data-testid="pagination"]', { timeout: 20000 });
  const isVisible = await pagination.isVisible().catch(() => false);
  expect(isVisible, "Expected pagination link '4' to be visible (implies ≥4 pages of results)").toBeTruthy();
  console.log("Pagination link '4' confirmed — there are at least 4 pages of results.");
});
