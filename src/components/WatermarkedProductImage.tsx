import type { ComponentProps } from 'react';
import { ProductImage } from './ProductImage';

/** The downloaded image carries the brand; there is no HTML overlay. */
export function WatermarkedProductImage(props: ComponentProps<typeof ProductImage>) {
  return <ProductImage {...props} watermark />;
}
