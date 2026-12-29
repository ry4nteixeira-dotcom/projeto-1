import type { ImageAsset, ImageSources } from '../content/types';

/** Mesmo valor do breakpoint estreito de tokens.css (48rem). */
const NARROW = '(max-width: 47.99rem)';

const srcSet = (sources: ImageSources, format: keyof ImageSources) =>
  sources[format].map(({ url, width }) => `${url} ${width}w`).join(', ');

export const hasSources = (image: ImageAsset): boolean => image.src.webp.length > 0;

interface ResponsiveImageProps {
  readonly image: ImageAsset;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
}

export function ResponsiveImage({ image, sizes, priority = false, className }: ResponsiveImageProps) {
  const { narrow } = image;
  return (
    <picture>
      {narrow && (
        <>
          <source media={NARROW} type="image/avif" srcSet={srcSet(narrow.src, 'avif')} sizes={sizes} width={narrow.width} height={narrow.height} />
          <source media={NARROW} type="image/webp" srcSet={srcSet(narrow.src, 'webp')} sizes={sizes} width={narrow.width} height={narrow.height} />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(image.src, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image.src, 'webp')} sizes={sizes} />
      <img
        className={className}
        src={image.src.webp.at(-1)?.url}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ backgroundColor: image.dominantColor }}
      />
    </picture>
  );
}
