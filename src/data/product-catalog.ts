import type { Product } from '@/routes/products';
import { legacyProductsByCategory } from './legacy-products';
import { minimalProducts } from './minimal-products';

export const productsByCategory: Record<string, Product[]> = {};
for (const [category, products] of Object.entries(legacyProductsByCategory)) {
  productsByCategory[category] = products.map(product => ({ ...product, style: 'Luxury Collection' }));
}
for (const product of minimalProducts) {
  (productsByCategory[product.category] ??= []).push(product);
}
export const MINIMAL_COLLECTION = 'BESPOKE MINIMALIST';
productsByCategory[MINIMAL_COLLECTION] = minimalProducts;

export const getCategoryProductCount = (category: string) => productsByCategory[category]?.length ?? 0;
