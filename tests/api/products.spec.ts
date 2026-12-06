import { test, expect } from '@playwright/test';
import { ProductListSchema, ProductSchema } from '../../src/api/schemas';

test.describe('Products API', () => {
  test('GET /products returns a paginated list matching the schema @smoke', async ({ request }) => {
    const res = await request.get('/products', { params: { limit: 5, skip: 10 } });
    expect(res.status()).toBe(200);

    const body = ProductListSchema.parse(await res.json());
    expect(body.products).toHaveLength(5);
    expect(body.skip).toBe(10);
    expect(body.products[0].id).toBe(11);
  });

  test('GET /products/{id} returns one product', async ({ request }) => {
    const res = await request.get('/products/1');
    expect(res.status()).toBe(200);
    const product = ProductSchema.parse(await res.json());
    expect(product.id).toBe(1);
  });

  test('GET /products/{id} for missing product returns 404', async ({ request }) => {
    const res = await request.get('/products/999999');
    expect(res.status()).toBe(404);
    expect((await res.json()).message).toContain('not found');
  });

  test('search returns only matching products', async ({ request }) => {
    const res = await request.get('/products/search', { params: { q: 'phone' } });
    expect(res.ok()).toBeTruthy();
    const raw = await res.json();
    const { products } = ProductListSchema.parse(raw);
    expect(products.length).toBeGreaterThan(0);
    // API searches in title AND description, so check both fields of the raw response
    for (const p of raw.products as { title: string; description: string }[]) {
      expect(`${p.title} ${p.description}`.toLowerCase()).toContain('phone');
    }
  });

  test('POST /products/add creates a product and echoes the data', async ({ request }) => {
    const newProduct = { title: 'QA Portfolio Test Product', price: 42 };
    const res = await request.post('/products/add', { data: newProduct });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject(newProduct);
    expect(body.id).toEqual(expect.any(Number));
  });
});
