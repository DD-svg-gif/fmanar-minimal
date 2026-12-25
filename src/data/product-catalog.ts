import type { Product } from '@/routes/products';
import { legacyProductsByCategory } from './legacy-products';
import { minimalProducts } from './minimal-products';

export const productsByCategory: Record<string, Product[]> = {};
for (const [category, products] of Object.entries(legacyProductsByCategory)) {
  productsByCategory[category] = products.map(product => ({ ...product, style: 'Luxury Collection' }));
}
export const MINIMAL_COLLECTION = 'BESPOKE MINIMALIST';
productsByCategory[MINIMAL_COLLECTION] = minimalProducts;

export const getCategoryProductCount = (category: string) =>
  (legacyProductsByCategory[category]?.length ?? 0) +
  minimalProducts.filter(product => product.category === category).length;
