// ─────────────────────────────────────────────────────────────────────────────
// components/ProductDetail — Detalhe completo de um produto
//
// Componente de apresentação: recebe o produto por props e só renderiza.
// Não faz fetch nem guarda estado.
// ─────────────────────────────────────────────────────────────────────────────

import Image from 'next/image';

import type { Product } from '@/types/product';
import { formatPrice, formatRating } from '@/utils/format';
import styles from './ProductDetail.module.css';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const isAvailable = product.available && product.stock > 0;
  const specs = Object.entries(product.specs ?? {});

  return (
    <article className={styles.container}>
      <div className={styles.media}>
        <Image
          src={product.image_url}
          alt={product.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className={styles.image}
        />
      </div>

      <div className={styles.info}>
        <p className={styles.meta}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.rating} title="Avaliação">
            <span aria-hidden="true">★</span> {formatRating(product.rating)}
          </span>
        </p>

        <h1 className={styles.name}>{product.name}</h1>
        <p className={styles.brand}>{product.brand}</p>

        <p className={styles.price}>{formatPrice(product.price)}</p>

        <p className={`${styles.stock} ${isAvailable ? styles.inStock : styles.outOfStock}`}>
          {isAvailable ? `Em estoque · ${product.stock} unidades` : 'Indisponível'}
        </p>

        <p className={styles.description}>{product.description}</p>

        {specs.length > 0 && (
          <section>
            <h2 className={styles.sectionTitle}>Especificações</h2>
            <dl className={styles.specs}>
              {specs.map(([key, value]) => (
                <div key={key} className={styles.specRow}>
                  <dt>{key.replace(/_/g, ' ')}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </article>
  );
}
