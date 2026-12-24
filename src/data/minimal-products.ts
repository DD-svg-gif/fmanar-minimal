import catalog from './italian-minimal.json';

// Set to the public Italian-Minimal folder URL after uploading the manifest.
// Local preview can use public/minimal with the same five source directories.
const base = (import.meta.env.VITE_MINIMAL_OSS_BASE_URL || '/minimal').replace(/\/+$/, '');
const imageUrl = (relative: string) => `${base}/${relative.split('/').map(encodeURIComponent).join('/')}`;

export const minimalProducts = catalog.map(product => ({
  id: product.id,
  name: product.name,
  category: product.category,
  style: product.style,
  tag: 'NEW',
  desc: 'Italian Minimal Collection · Contact us for specifications',
  img: imageUrl(product.images[0]),
  images: product.images.map(imageUrl),
}));
