// Funções puras de formatação — sem React, fáceis de testar.

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

/** 4599.9 → "R$ 4.599,90" */
export function formatPrice(value: number): string {
  return brlFormatter.format(value);
}

/** 4.7 → "4,7" */
export function formatRating(value: number): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
