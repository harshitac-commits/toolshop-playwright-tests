import { test, expect } from '@playwright/test';

test('POST /users/register creates a new user', async ({ request }) => {
    const uniqueId = crypto.randomUUID();
    const newUser = {
        first_name: 'Test',
        last_name: 'User',
        dob: '1990-05-20',
        phone: '4165550123',
        email: `test-${uniqueId}@example.com`,
        password: `Pw1!${uniqueId.slice(0, 12)}`,
        address: {
            street: 'Main Street',
            house_number: '10',
            city: 'Toronto',
            state: 'Ontario',
            country: 'CA',
            postal_code: 'M5V1A1',
        },
    };

    const response = await request.post('https://api.practicesoftwaretesting.com/users/register', {
        data: newUser,
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.email).toBe(newUser.email);
    expect(body).toHaveProperty('id');
    expect(body).not.toHaveProperty('password');
});