import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { byOrder } from './format';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/albums/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

export interface Photo {
  image: ImageMetadata;
  alt: string;
  caption?: string;
}

/** "keila-waterfall.jpg" gives "Keila waterfall"; camera names give a generic text. */
function altFromFile(file: string, album: string, number: number): string {
  const words = file.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
  if (/^(dsc|img|pxl|dji|photo)?[\s\d]*$/i.test(words)) return `${album} photo ${number}`;
  return words[0].toUpperCase() + words.slice(1);
}

/** Photos listed in index.md come first, in that order; the rest follow by file name. */
export function getPhotos(album: CollectionEntry<'albums'>): Photo[] {
  const folder = `/src/content/albums/${album.id}/`;
  const found = new Map(
    Object.entries(files)
      .filter(([path]) => path.startsWith(folder))
      .map(([path, module]) => [path.slice(folder.length), module.default]),
  );
  const listed = album.data.photos;
  for (const { file } of listed) {
    if (!found.has(file)) {
      throw new Error(`Album "${album.id}": index.md lists "${file}", but it is not in the folder.`);
    }
  }
  const order = [
    ...listed.map((p) => p.file),
    ...[...found.keys()]
      .filter((file) => !listed.some((p) => p.file === file))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true })),
  ];
  return order.map((file, i) => {
    const info = listed.find((p) => p.file === file);
    return {
      image: found.get(file)!,
      alt: info?.alt ?? info?.caption ?? altFromFile(file, album.data.title, i + 1),
      caption: info?.caption,
    };
  });
}

export async function getAlbums() {
  const albums = (await getCollection('albums')).sort(byOrder);
  return albums.map((album) => ({ album, photos: getPhotos(album) }));
}
