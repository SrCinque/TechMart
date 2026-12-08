'use client';

// Estado da listagem: loading, error e data, com função de retry.
// A página só lê este estado e decide o que renderizar.

import { useCallback, useEffect, useState } from 'react';

import { ApiError, getProducts } from '@/services/products';
import type { ProductSummary } from '@/types/product';

interface UseProductsResult {
  products: ProductSummary[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Cancela a requisição se o componente desmontar ou o usuário pedir retry
    // antes da resposta chegar, evitando atualizar estado com dado velho.
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    getProducts(controller.signal)
      .then(setProducts)
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof ApiError ? err.message : 'Erro inesperado.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { products, loading, error, retry };
}
