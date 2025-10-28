import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { bbcSportPage } from "../pageObjects/bbcSportPage";
import { ICustomWorld } from "../support/world";

Given(
  "I navigate to the BBC Sport Formula 1 results page",
  { timeout: 60000 },
  async function (this: ICustomWorld) {
    const sportPage = new bbcSportPage(this.page!);
    await sportPage.openF1ResultsPage();
  }
);

When("I check the race results for the 2023 Las Vegas Grand Prix", async function (this: ICustomWorld) {
  if (!this.page) throw new Error("Playwright page not initialized.");
  const sportPage = new bbcSportPage(this.page);
  this.results = await sportPage.getTopThreeResults();
});

Then("the top three finishers should be:", async function (this: ICustomWorld, dataTable) {
  if (!this.results || this.results.length === 0) {
    throw new Error(" No race results were captured from getTopThreeResults()");
  }

  const expectedResults = dataTable.hashes();
  const actualResults = this.results;

  console.log("Expected:", expectedResults);
  console.log("Actual:", actualResults);
  console.table(actualResults);

  for (let i = 0; i < expectedResults.length; i++) {
    const expected = expectedResults[i];
    const actual = actualResults[i];
    expect(actual.driver.toLowerCase()).toContain(expected.Driver.toLowerCase());
    console.log(` Match ${expected.Position}: ${expected.Driver} found on BBC page`);
  }
});