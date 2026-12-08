import data from '@/data/products.json';
import { NotFoundError } from '../infra/errors';
const products = data.products;

async function findAllProducts() {
    return data
}

 function findProductById(productId) {
    
    const product = products.find((p)=> p.id === productId)

    if(!Number.isInteger(productId) || productId <= 0){

    }

    if(!product){
        throw new NotFoundError({
            cause: "ID do produto não existe.",
            error: "Produto não encontrado."
        })
    } 

    return product
}

const productsObj = {
    findAllProducts,
    findProductById
}

export default productsObj;