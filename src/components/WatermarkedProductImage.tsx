import type { ComponentProps } from 'react';
import { ProductImage } from './ProductImage';

/** Product-page branding; the overlay never intercepts gallery gestures or clicks. */
export function WatermarkedProductImage(props: ComponentProps<typeof ProductImage>) {
  return (
    <span className="relative isolate flex h-full w-full min-h-0 items-center justify-center overflow-hidden" style={{ containerType: 'inline-size' }}>
      <ProductImage {...props} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] flex select-none items-center justify-center overflow-hidden">
        <span className="whitespace-nowrap font-sans font-medium text-white" style={{
          fontSize: 'clamp(11px, 5cqw, 42px)',
          letterSpacing: '0.16em',
          opacity: 0.42,
          transform: 'rotate(-18deg)',
          textShadow: '0 1px 3px rgba(0,0,0,0.8), 0 0 1px rgba(0,0,0,0.9)',
        }}>FMANAR HOME</span>
      </span>
    </span>
  );
}
