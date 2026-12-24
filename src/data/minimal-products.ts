import catalog from './italian-minimal.json';

// Public OSS assets uploaded for all six source directories.
// Override with /minimal only when explicitly previewing local originals.
const base = (import.meta.env.VITE_MINIMAL_OSS_BASE_URL || 'https://haiwaifmanarcp.oss-cn-hongkong.aliyuncs.com/Italian-Minimal').replace(/\/+$/, '');
const imageUrl = (relative: string) => `${base}/${relative.split('/').map(encodeURIComponent).join('/')}`;

export const minimalProducts = catalog.map(product => ({
  id: product.id,
  name: product.name,
  category: product.category,
  productType: product.productType,
  style: 'BESPOKE MINIMALIST',
  tag: 'NEW',
  desc: 'BESPOKE MINIMALIST · Contact us for specifications',
  img: imageUrl(product.images[0]),
  images: product.images.map(imageUrl),
}));
