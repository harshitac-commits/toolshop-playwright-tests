import { test, expect } from '@playwright/test';

test('GET /products returns a paginated list', async ({ request }) => {
    const response = await request.get('https://api.practicesoftwaretesting.com/products');
    await expect(response).toBeOK();
    const body = await response.json();

    expect(body.current_page).toBe(1);

    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);

    expect(body.data.length).toBeLessThanOrEqual(body.per_page);

    const firstProduct = body.data[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(typeof firstProduct.price).toBe('number');
});