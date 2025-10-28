import { Given, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { ApiHelper } from "../pageObjects/apiHelper";
import { ICustomWorld } from "../support/world";

let apiHelper: ApiHelper;
let apiResponse: any[];

Given("I send a GET request to {string}", async function (this: ICustomWorld, url: string) {
    apiHelper = new ApiHelper();
    await apiHelper.init();
    apiResponse = await apiHelper.getAllCountries();
    console.log(`Retrieved ${apiResponse.length} countries`);
});

Then("the response should conform to the expected schema", async function () {
  await apiHelper.validateResponseSchema(apiResponse);
});

Then("I should see at least {int} countries in the response", async function (minCount: number) {
  console.log(`🌍 Expected ≥${minCount}, Actual: ${apiResponse.length}`);
  expect(apiResponse.length).toBeGreaterThanOrEqual(minCount);
});

Then('the response for South Africa should include "South African Sign Language" in its official languages',
    async function () {
        const southAfrica = apiResponse.find(
            (c) => c.name.common.toLowerCase() === "south africa"
        );

        expect(southAfrica).toBeTruthy();



        const langs = Object.values(southAfrica.languages) as string[];
        console.log("South African official languages:", langs);

        const hasSASL = langs.some(
            (lang: string) => lang.toLowerCase().includes("sign")
        );


        expect(hasSASL, "SASL not found in South African languages").toBeTruthy();
        console.log("South African Sign Language (SASL) is present.");
    }
);
