// GET /api/v1/products           → lista todos os produtos
// GET /api/v1/products?search=x  → produtos cujo nome ou categoria contém "x"
//                                  (sem diferenciar maiúsculas nem acentos)

import productsObj from '@/models/products';
import { withErrorHandler } from '@/infra/handler';

export const GET = withErrorHandler(async (request) => {
  const search = new URL(request.url).searchParams.get('search');

  const result =
    search === null
      ? await productsObj.findAllProducts()
      : await productsObj.searchProducts(search);

  return Response.json(result);
});
