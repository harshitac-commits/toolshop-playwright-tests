import { test, expect } from '@playwright/test';

test('POST /users/login returns an access token', async ({ request }) => {
    test.skip(!!process.env.CI, 'Test user is wiped daily; needs API registration first');
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;
    if (!email || !password) {
        throw new Error('Missing TEST_USER_EMAIL or TEST_USER_PASSWORD in .env');
    }

    const response = await request.post('https://api.practicesoftwaretesting.com/users/login', {
        data: { email, password },
    });
    await expect(response).toBeOK();
    const body = await response.json();

    expect(typeof body.access_token).toBe('string');
    expect(body.access_token.length).toBeGreaterThan(0);
    expect(body.expires_in).toBeGreaterThan(0);
});

test('POST /users/login rejects invalid credentials', async ({ request }) => {
    const email = 'unreg@example.com';
    const password = '12345';

    const response = await request.post('https://api.practicesoftwaretesting.com/users/login', {
        data: { email, password },
    });

    expect(response.status()).toBe(401);
    const body = await response.json();

    expect(body.error).toBe('Unauthorized');
    expect(body).not.toHaveProperty('access_token');

});

test('GET /users/me returns the logged-in user', async ({ request }) => {
    test.skip(!!process.env.CI, 'Test user is wiped daily; needs API registration first');
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;
    if (!email || !password) {
        throw new Error('Missing email or password in .env');
    }

    const response = await request.post('https://api.practicesoftwaretesting.com/users/login', {
        data: { email, password },
    });
    await expect(response).toBeOK();
    const body = await response.json();
    const token = body.access_token;

    const meResponse = await request.get('https://api.practicesoftwaretesting.com/users/me', {
        headers: { Authorization: `Bearer ${token}` },
    });
    await expect(meResponse).toBeOK();
    const meBody = await meResponse.json();
    expect(meBody.email).toBe(email);
});

test('GET /users/me rejects a request without a token', async ({ request }) => {
    const meResponse = await request.get('https://api.practicesoftwaretesting.com/users/me');
    expect(meResponse.status()).toBe(401);

    const meBody = await meResponse.json();
    expect(meBody.message).toBe('Unauthorized');
    expect(meBody).not.toHaveProperty('email');

});