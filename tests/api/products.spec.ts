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

test('GET /products/{id} returns the requested product', async ({ request }) => {
    const listResponse = await request.get('https://api.practicesoftwaretesting.com/products');
    await expect(listResponse).toBeOK();

    const list = await listResponse.json();
    const expectedProduct = list.data[0];

    const response = await request.get(`https://api.practicesoftwaretesting.com/products/${expectedProduct.id}`);
    await expect(response).toBeOK();
    const product = await response.json();

    expect(product.id).toBe(expectedProduct.id);
    expect(product.name).toBe(expectedProduct.name);
});

test('GET /products/{id} returns 404 for an unknown product', async ({ request }) => {
    const response = await request.get('https://api.practicesoftwaretesting.com/products/01AAAAAAAAAAAAAAAAAAAAAAAA');
    expect(response.status()).toBe(404);
    const body = await response.json();
    expect(body.message).toBe('Requested item not found');
});