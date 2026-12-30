import { imageVariants, imageDimensions } from '../../data/imageVariants.js';

export function ResponsiveImage({ src, alt, loading = 'lazy', fetchPriority, className, sizes = '(min-width: 1024px) 550px, 100vw' }) {
  const variant = imageVariants[src];
  if (!variant) return <img width={imageDimensions[src]?.width} height={imageDimensions[src]?.height} src={src} alt={alt} loading={loading} fetchPriority={fetchPriority} decoding="async" className={className} />;
  const sourceSet = (format, widths = [640, 960, 1280]) => widths.map((width) => `${variant.base}-${width}.${format} ${width}w`).join(', ');
  return <picture>
    {!variant.webpWidths && <source type="image/avif" srcSet={sourceSet('avif')} sizes={sizes} />}
    <source type="image/webp" srcSet={sourceSet('webp', variant.webpWidths)} sizes={sizes} />
    <img src={src} alt={alt} width={variant.width} height={variant.height} loading={loading} fetchPriority={fetchPriority} decoding="async" className={className} />
  </picture>;
}
