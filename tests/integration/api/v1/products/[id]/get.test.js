import { BASE_URL, waitForAllServices } from 'tests/orchestrator';

beforeAll(async () => {
  await waitForAllServices();
});

describe('GET to /api/v1/products/[id]', () => {
  test('Deve retornar 200 com o produto quando o id existe', async () => {
    const response = await fetch(`${BASE_URL}/api/v1/products/1`);
    expect(response.status).toBe(200);

    const body = await response.json();
    expect(body.product).toEqual(
      expect.objectContaining({
        id: 1,
        name: expect.any(String),
        description: expect.any(String),
        specs: expect.any(Object),
      }),
    );
  });

  test('Deve retornar 404 quando o produto não existe', async () => {
    const response = await fetch(`${BASE_URL}/api/v1/products/999`);
    expect(response.status).toBe(404);

    const body = await response.json();
    expect(body.error).toBe('Produto não encontrado.');
    expect(body).not.toHaveProperty('product');
  });

  test('Deve retornar 400 quando o id é inválido', async () => {
    for (const invalidId of ['abc', '0', '-1']) {
      const response = await fetch(`${BASE_URL}/api/v1/products/${invalidId}`);
      expect(response.status).toBe(400);

      const body = await response.json();
      expect(body.error).toBe('ID do produto inválido.');
      expect(body).not.toHaveProperty('product');
    }
  });
});
