// ─────────────────────────────────────────────────────────────────────────────
// app/api/v1/products/[id]/route.js — Endpoint: GET /api/v1/products/:id
//
// TAREFA:
//   1. Ler o parâmetro `id` de params
//   2. Encontrar o produto correspondente em products.json
//   3. Retornar o produto encontrado como JSON
//   4. Retornar status 404 com mensagem de erro se o produto não existir
//
// Exemplo de resposta — produto encontrado (200):
//   { "product": { id, name, price, ... } }
//
// Exemplo de resposta — não encontrado (404):
//   { "error": "Produto não encontrado" }
// ─────────────────────────────────────────────────────────────────────────────

import productsObj from '@/models/products';
import { withErrorHandler } from '@/infra/handler';

export const GET = withErrorHandler(async (_request, { params }) => {
  const { id } = await params;
  const productId = Number(id);

  const result = await productsObj.findProductById(productId);
  return Response.json({ product: result });
});
