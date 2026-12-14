import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Search', () => {
    let homePage: HomePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.goto();
    });


    test('search returns only matching products', async () => {
        const searchText = 'pliers';
        await homePage.search(searchText);
        await expect(homePage.caption).toHaveText(`Searched for: ${searchText}`);
        await expect(homePage.productNames.filter({ hasNotText: new RegExp(searchText, 'i') })).toHaveCount(0);
        await expect(homePage.productNames.first()).toBeVisible();
    });

    test('search with no matches shows a no-results message', async () => {
        const searchText = 'zhe';
        await homePage.search(searchText);
        await expect(homePage.productNames).toHaveCount(0);
        await expect(homePage.noResultMessage).toHaveText('There are no products found.');
    });


});

