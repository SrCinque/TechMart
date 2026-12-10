import data from '@/data/products.json';
import { NotFoundError, ValidationError } from '../infra/errors';
const products = data.products;

async function findAllProducts() {
  return data;
}

function findProductById(productId) {
  if (!Number.isInteger(productId) || productId <= 0) {
    throw new ValidationError({
      message: 'ID do produto inválido.',
      action: 'Informe um ID numérico inteiro e maior que zero.',
    });
  }

  const product = products.find((p) => p.id === productId);

  if (!product) {
    throw new NotFoundError({
      cause: 'ID do produto não existe.',
      message: 'Produto não encontrado.',
    });
  }

  return product;
}

const productsObj = {
  findAllProducts,
  findProductById,
};

export default productsObj;
