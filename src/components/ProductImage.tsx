import { useState, type ImgHTMLAttributes } from 'react';
import { productImageUrl } from '@/lib/product-images';

type Props = ImgHTMLAttributes<HTMLImageElement> & { imageWidth?: number };
const placeholder = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#0b0907"/><text x="300" y="205" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#aaa">Image unavailable</text></svg>');

function Image({ src = '', imageWidth = 720, alt, ...props }: Props) {
  const [attempt, setAttempt] = useState(0);
  const optimized = productImageUrl(src, imageWidth);
  return <img {...props} alt={alt} decoding="async" referrerPolicy="no-referrer"
    src={attempt === 0 ? optimized : attempt === 1 ? src : placeholder}
    onError={() => setAttempt(current => Math.min(2, current + 1))} />;
}

export function ProductImage(props: Props) {
  return <Image key={props.src} {...props} />;
}
