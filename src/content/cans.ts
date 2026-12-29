import type { ImageAsset, ImageSources } from './types';

/** Renders originais (assets-src/3d). Derivados por scripts/optimize-images.mjs. */
export const imageSources = (stem: string, widths: readonly number[]): ImageSources => {
  const list = (format: string) => widths.map((width) => ({ url: `images/${stem}-${width}.${format}`, width }));
  return { avif: list('avif'), webp: list('webp') };
};

export const canAsset = (stem: string, alt: string, dominantColor = 'transparent'): ImageAsset => ({
  src: imageSources(stem, [360, 560, 800, 1120]),
  width: 1200,
  height: 2400,
  alt,
  dominantColor,
});
