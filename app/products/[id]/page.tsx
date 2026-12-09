'use client';

// ─────────────────────────────────────────────────────────────────────────────
// app/products/[id]/page.tsx — Página de Detalhe do Produto
//
// Só monta a tela: lê o estado do useProduct e decide o que mostrar.
// O fetch fica em services/, o estado em hooks/, o detalhe em components/.
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link';

import ProductDetail from '@/components/ProductDetail/ProductDetail';
import { useProduct } from '@/hooks/useProduct';
import styles from './page.module.css';

export default function ProductPage({ params }: { params: { id: string } }) {
  const { product, loading, error, notFound, retry } = useProduct(Number(params.id));

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backLink}>
        ← Voltar ao catálogo
      </Link>

      {loading && (
        <p className={styles.loading} role="status">
          Carregando produto…
        </p>
      )}

      {!loading && notFound && (
        <div className={styles.error} role="alert">
          <p>Produto não encontrado.</p>
        </div>
      )}

      {!loading && error && (
        <div className={styles.error} role="alert">
          <p>{error}</p>
          <button type="button" className={styles.retry} onClick={retry}>
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && product && !notFound && !error && <ProductDetail product={product} />}
    </div>
  );
}
