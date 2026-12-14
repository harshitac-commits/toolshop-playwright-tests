import { type Page, type Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly caption: Locator;
    readonly productNames: Locator;
    readonly noResultMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.caption = page.getByRole('heading', { name: /Searched for/ });
        this.productNames = page.getByTestId('product-name');
        this.noResultMessage = page.getByTestId('no-results');
    }

    async goto() {
        await this.page.goto('/');
    }

    async search(searchTerm: string) {
        await this.searchBox.fill(searchTerm);
        await this.searchButton.click();

    }

}