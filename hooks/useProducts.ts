'use client';

// Estado da listagem: loading, error e data, com função de retry.
// Recebe o termo de busca e espera o usuário parar de digitar antes de buscar.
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

const SEARCH_DELAY_MS = 300;

export function useProducts(search = ''): UseProductsResult {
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

    // Debounce: cada tecla cancela o timer anterior, então só busca
    // quando o usuário fica SEARCH_DELAY_MS sem digitar.
    const timer = setTimeout(() => {
      getProducts(search, controller.signal)
        .then(setProducts)
        .catch((err: unknown) => {
          if (controller.signal.aborted) return;
          // 404 = nenhum produto encontrado: mostra a lista vazia, não um erro.
          if (err instanceof ApiError && err.status === 404) {
            setProducts([]);
            return;
          }
          setError(err instanceof ApiError ? err.message : 'Erro inesperado.');
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, SEARCH_DELAY_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { products, loading, error, retry };
}
