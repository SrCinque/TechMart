// Tipos de domínio compartilhados pelo front-end.

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  image_url: string;
  description: string;
  available: boolean;
  specs: Record<string, string>;
}

/** Campos usados na listagem (o card não precisa de descrição nem specs). */
export type ProductSummary = Omit<Product, 'description' | 'specs'>;
