import data from '@/data/products.json';
import { NotFoundError, ValidationError } from '../infra/errors';
const products = data.products;

const SEARCH_MAX_LENGTH = 100;

async function findAllProducts() {
  return data;
}

/** Minúsculas e sem acentos, para "perifericos" encontrar "Periféricos". */
function normalize(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/**
 * Busca produtos cujo nome ou categoria contenha o termo informado.
 * Termo vazio devolve todos os produtos; nenhum resultado devolve lista vazia.
 */
function searchProducts(term) {
  if (typeof term !== 'string') {
    throw new ValidationError({
      message: 'Termo de busca inválido.',
      action: 'Informe o termo de busca como texto.',
    });
  }

  if (term.length > SEARCH_MAX_LENGTH) {
    throw new ValidationError({
      message: 'Termo de busca muito longo.',
      action: `Informe um termo com no máximo ${SEARCH_MAX_LENGTH} caracteres.`,
    });
  }

  const query = normalize(term);
  if (!query) return { products };

  const result = products.filter(
    (p) => normalize(p.name).includes(query) || normalize(p.category).includes(query),
  );

  return { products: result };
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
  searchProducts,
};

export default productsObj;
