import { BASE_URL, waitForAllServices } from 'tests/orchestrator';

beforeAll(async () => {
  await waitForAllServices();
});

describe('GET to /api/v1/products', () => {
  test('Deve retornar 200 com a lista completa de produtos', async () => {
    const response = await fetch(`${BASE_URL}/api/v1/products`);
    expect(response.status).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products).toHaveLength(10);

    // Campos de que a listagem do front-end depende.
    for (const product of body.products) {
      expect(product).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          brand: expect.any(String),
          category: expect.any(String),
          price: expect.any(Number),
          stock: expect.any(Number),
          rating: expect.any(Number),
          image_url: expect.any(String),
          available: expect.any(Boolean),
        }),
      );
    }
  });
});
