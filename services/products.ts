// Camada de acesso à API. Faz a requisição HTTP e converte falhas em ApiError.
// Não sabe nada de React: pode ser usada por hooks, Server Components ou testes.

import type { Product, ProductSummary } from '@/types/product';

export class ApiError extends Error {
  /** Status HTTP da resposta; 0 quando a requisição nem chegou ao servidor. */
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(path, init);
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor. Verifique sua conexão.', 0);
  }

  if (!response.ok) {
    // A API devolve { error: string } nas falhas tratadas pelo withErrorHandler.
    const body = await response.json().catch(() => null);
    const message =
      typeof body?.error === 'string' ? body.error : 'Não foi possível carregar os dados.';
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

/** Lista os produtos; com `search`, só os que têm o termo no nome ou na categoria. */
export async function getProducts(search = '', signal?: AbortSignal): Promise<ProductSummary[]> {
  const term = search.trim();
  const path = term ? `/api/v1/products?search=${encodeURIComponent(term)}` : '/api/v1/products';
  const data = await request<{ products: ProductSummary[] }>(path, { signal });
  return data.products;
}

export async function getProductById(id: number, signal?: AbortSignal): Promise<Product> {
  const data = await request<{ product: Product }>(`/api/v1/products/${id}`, { signal });
  return data.product;
}
