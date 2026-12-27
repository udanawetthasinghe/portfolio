import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/photos/hikes/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

export function getHikePhoto(file: string): ImageMetadata {
  const photo = files[`/photos/hikes/${file}`];
  if (!photo) throw new Error(`Hike photo "${file}" is not in photos/hikes/.`);
  return photo.default;
}
