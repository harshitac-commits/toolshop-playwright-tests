import { test, expect } from '@playwright/test';

test.describe('Login', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/auth/login');
    });

    test('customer can log in with valid credentials', async ({ page }) => {
        await page.getByLabel('Email address').fill('hp.playwright.login@example.com');
        await page.getByTestId('password').fill('_Test1234@HP');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();
    });

    test('login fails with an unregistered user', async ({ page }) => {
        await page.getByLabel('Email address').fill('not-reg@example.com');
        await page.getByTestId('password').fill('Test1234');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByTestId('login-error')).toHaveText('Invalid email or password');
    });

    test('login fails with blank password', async ({ page }) => {
        await page.getByLabel('Email address').fill('not-reg@example.com');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByTestId('password-error')).toHaveText('Password is required');
    });
});