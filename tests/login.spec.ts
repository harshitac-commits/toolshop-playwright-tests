import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('customer can log in with valid credentials', async ({ page }) => {
        test.skip(!!process.env.CI, 'Site bot protection blocks CI runners on /account');
        const email = process.env.TEST_USER_EMAIL;
        const password = process.env.TEST_USER_PASSWORD;
        if (!email || !password) {
            throw new Error('Missing TEST_USER_EMAIL or TEST_USER_PASSWORD in .env');
        }
        await loginPage.login(email, password);
        await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();
    });

    test('login fails with an unregistered user', async () => {
        await loginPage.login('not-reg@example.com', 'Test1234');
        await expect(loginPage.loginError).toHaveText('Invalid email or password');
    });

    test('login fails with blank password', async () => {
        await loginPage.login('not-reg@example.com', '');
        await expect(loginPage.passwordError).toHaveText('Password is required');
    });
});