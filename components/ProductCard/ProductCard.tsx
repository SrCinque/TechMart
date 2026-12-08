// ─────────────────────────────────────────────────────────────────────────────
// components/ProductCard — Card de produto para a listagem
//
// Componente de apresentação: recebe o produto por props e só renderiza.
// Não faz fetch nem guarda estado. O card inteiro é um link para o detalhe.
// ─────────────────────────────────────────────────────────────────────────────

import Image from 'next/image';
import Link from 'next/link';

import type { ProductSummary } from '@/types/product';
import { formatPrice, formatRating } from '@/utils/format';
import styles from './ProductCard.module.css';

/** Abaixo deste estoque o card avisa "Últimas unidades". */
const LOW_STOCK_THRESHOLD = 5;

interface ProductCardProps {
  product: ProductSummary;
}

type StockStatus = 'available' | 'low' | 'unavailable';

function getStockStatus({ available, stock }: ProductSummary): StockStatus {
  if (!available || stock <= 0) return 'unavailable';
  if (stock <= LOW_STOCK_THRESHOLD) return 'low';
  return 'available';
}

const STOCK_LABEL: Record<StockStatus, (stock: number) => string> = {
  available: () => 'Em estoque',
  low: (stock) => `Últimas ${stock} unidades`,
  unavailable: () => 'Indisponível',
};

export default function ProductCard({ product }: ProductCardProps) {
  const status = getStockStatus(product);
  const isUnavailable = status === 'unavailable';

  return (
    <Link
      href={`/products/${product.id}`}
      className={`${styles.card} ${isUnavailable ? styles.unavailable : ''}`}
    >
      <div className={styles.media}>
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={styles.image}
        />
        <span className={`${styles.badge} ${styles[status]}`}>
          {STOCK_LABEL[status](product.stock)}
        </span>
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.rating} title="Avaliação">
            <span aria-hidden="true">★</span> {formatRating(product.rating)}
          </span>
        </p>

        <h2 className={styles.name}>{product.name}</h2>
        <p className={styles.brand}>{product.brand}</p>

        <p className={styles.price}>{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
