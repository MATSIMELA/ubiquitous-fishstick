import { Page, expect } from "@playwright/test";

export class bbcSearchPage {
    constructor(private page: Page) { }

    /**
     * Navigate to BBC Sport homepage and open the Search BBC page.
     */
    async openHomePage() {
        const page = this.page;

        // Go to the BBC Sport homepage
        await page.goto("https://www.bbc.com/sport", { waitUntil: "domcontentloaded" });

        // Wait for and click the "Search BBC" link
        const searchLink = page.getByRole("link", { name: "Search BBC" });
        console.log("⏳ Waiting for 'Search BBC' link...");
        await expect(searchLink).toBeVisible({ timeout: 20000 });

        await searchLink.click();
        console.log("Clicked 'Search BBC' link");

        await page.getByRole('textbox', { name: 'Search news, topics and more' }).click();



        // Wait for redirect to the global search page
        await page.waitForURL(/bbc\.com\/search/, { timeout: 20000 });
        console.log("Search input ready");
    }

    /**
     * Perform a search for the specified query.
     */
    async searchFor(query: string) {
        const page = this.page;
        const searchInput = page.getByRole('textbox', { name: 'Search news, topics and more' })

        await page.getByRole('textbox', { name: 'Search news, topics and more' }).click();
        await page.getByRole('textbox', { name: 'Search news, topics and more' }).fill('Sport 2023');
        await page.getByRole('button', { name: 'Search' }).click();
        await page.getByTestId('pagination').getByRole('link', { name: '4' }).click();
        console.log(`Searching for: "${query}"`);
        await searchInput.fill(query);
        await searchInput.press("Enter");
        console.log("Results loaded");
    }


    async goToPageFourIfExists() {
        const page = this.page;
        const pagination = page.locator('[data-testid="pagination"] a:has-text("4")');

        console.log("⏳ Checking for pagination link 4...");

        // Wait a bit for pagination to appear
        await page.waitForSelector('[data-testid="pagination"]', { timeout: 20000 }).catch(() => {
            throw new Error(" Pagination section did not appear within 20s.");
        });

        const isVisible = await pagination.isVisible().catch(() => false);

        //  Assert that page 4 exists
        expect(isVisible, "Expected pagination link '4' to be visible").toBeTruthy();

        if (isVisible) {
            await pagination.click();
            await page.waitForTimeout(1500);
            console.log("➡ Navigated to page 4");
        } else {
            console.log(" Page 4 not available — staying on page 1");
        }
    }

}
