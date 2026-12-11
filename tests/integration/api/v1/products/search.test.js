import { BASE_URL, waitForAllServices } from 'tests/orchestrator';

beforeAll(async () => {
  await waitForAllServices();
});

async function search(term) {
  const response = await fetch(`${BASE_URL}/api/v1/products?search=${encodeURIComponent(term)}`);
  return { response, body: await response.json() };
}

describe('GET to /api/v1/products?search=', () => {
  test('Busca pelo nome do produto', async () => {
    const { response, body } = await search('ultrabook');
    expect(response.status).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
    for (const p of body.products) {
      expect(p.name.toLowerCase()).toContain('ultrabook');
    }
  });

  test('Busca pela categoria, ignorando maiúsculas e acentos', async () => {
    const { response, body } = await search('PERIFERICOS');
    expect(response.status).toBe(200);
    expect(body.products).toHaveLength(4);
    for (const p of body.products) {
      expect(p.category).toBe('Periféricos');
    }
  });

  test('Termo vazio devolve todos os produtos', async () => {
    const { response, body } = await search('   ');
    expect(response.status).toBe(200);
    expect(body.products).toHaveLength(10);
  });

  test('Termo sem resultado devolve 200 com lista vazia', async () => {
    const { response, body } = await search('xyz-inexistente');
    expect(response.status).toBe(200);
    expect(body.products).toEqual([]);
  });

  test('Termo com mais de 100 caracteres devolve 400', async () => {
    const { response, body } = await search('a'.repeat(101));
    expect(response.status).toBe(400);
    expect(body.name).toBe('ValidationError');
  });
});
