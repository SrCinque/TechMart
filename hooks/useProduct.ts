'use client';

// Estado do detalhe: loading, error e data de um único produto, com retry.
// Mesmo formato do useProducts; `notFound` separa o 404 dos demais erros.

import { useCallback, useEffect, useState } from 'react';

import { ApiError, getProductById } from '@/services/products';
import type { Product } from '@/types/product';

interface UseProductResult {
  product: Product | null;
  loading: boolean;
  error: string | null;
  notFound: boolean;
  retry: () => void;
}

export function useProduct(id: number): UseProductResult {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // id fora do formato válido nem vai para a API.
    if (!Number.isInteger(id) || id <= 0) {
      setProduct(null);
      setNotFound(true);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError(null);
    setNotFound(false);

    getProductById(id, controller.signal)
      .then(setProduct)
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true);
          return;
        }
        setError(err instanceof ApiError ? err.message : 'Erro inesperado.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { product, loading, error, notFound, retry };
}
