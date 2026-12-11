'use client';

// ─────────────────────────────────────────────────────────────────────────────
// app/page.tsx — Página de Listagem de Produtos
//
// Só monta a tela: lê o estado do useProducts e decide o que mostrar.
// O fetch fica em services/, o estado em hooks/, o card em components/.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react';

import ProductCard from '@/components/ProductCard/ProductCard';
import { useProducts } from '@/hooks/useProducts';
import styles from './page.module.css';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const { products, loading, error, retry } = useProducts(search);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Catálogo de Produtos</h1>
        {!loading && !error && (
          <p className={styles.count}>
            {products.length} {products.length === 1 ? 'produto' : 'produtos'}
          </p>
        )}
      </header>

      <input
        type="search"
        className={styles.search}
        placeholder="Buscar por nome ou categoria…"
        aria-label="Buscar produtos por nome ou categoria"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && (
        <p className={styles.loading} role="status">
          Carregando produtos…
        </p>
      )}

      {error && (
        <div className={styles.error} role="alert">
          <p>{error}</p>
          <button type="button" className={styles.retry} onClick={retry}>
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p className={styles.empty}>
          {search.trim()
            ? `Nenhum produto encontrado para "${search.trim()}".`
            : 'Nenhum produto cadastrado no momento.'}
        </p>
      )}

      {!loading && !error && products.length > 0 && (
        <ul className={styles.grid}>
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
