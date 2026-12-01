import { test, expect } from '@playwright/test';

test.describe('Search', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('search returns only matching products', async ({ page }) => {
        const searchTerm = 'pliers';
        await page.getByRole('textbox', { name: 'Search' }).fill(searchTerm);
        await page.getByRole('button', { name: 'Search' }).click();
        await expect(page.getByRole('heading', { name: `Searched for: ${searchTerm}` })).toBeVisible();
        const productNames = page.getByTestId('product-name');
        await expect(productNames.filter({ hasNotText: new RegExp(searchTerm, 'i') })).toHaveCount(0);
        await expect(productNames.first()).toBeVisible();
    });

    test('search with no matches shows a no-results message', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Search' }).fill('xyz123');
        await page.getByRole('button', { name: 'Search' }).click();
        const productNames = page.getByTestId('product-name');
        await expect(productNames).toHaveCount(0);
        await expect(page.getByTestId('no-results')).toHaveText('There are no products found.');
    });

});
