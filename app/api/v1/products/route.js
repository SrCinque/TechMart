import productsObj from '@/models/products';
import { withErrorHandler } from '@/infra/handler';

export const GET = withErrorHandler(async () => {
  const result = await productsObj.findAllProducts();
  return Response.json(result);
});
