import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const MAX = 2000; // longest side of the full-size photo, in pixels

/** The large version of a photo that opens in the lightbox. */
export async function getFullSize(image: ImageMetadata) {
  const scale = Math.min(1, MAX / Math.max(image.width, image.height));
  const size = { width: Math.round(image.width * scale), height: Math.round(image.height * scale) };
  const full = await getImage({ src: image, format: 'webp', quality: 85, ...size });
  return { ...size, href: full.src };
}
