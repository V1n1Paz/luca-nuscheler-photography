import type { GalleryCatalog, GalleryPhoto } from '../../data/gallery.ts';
import { isRecord, parseGalleryPhoto } from './validation.ts';


export function parseGalleryCatalog(value: unknown): GalleryCatalog {
  if (!isRecord(value) || value.version !== 1 || !Array.isArray(value.photos)) {
    throw new Error('Formato de catálogo incompatível.');
  }

  const ids = new Set<string>();
  const names = new Set<string>();
  const photos: GalleryPhoto[] = [];
  for (const item of value.photos) {
    const photo = parseGalleryPhoto(item);
    if (!photo || ids.has(photo.id) || names.has(photo.fileName)) continue;
    ids.add(photo.id);
    names.add(photo.fileName);
    photos.push(photo);
  }
  if (value.photos.length && !photos.length) {
    throw new Error('O catálogo não contém registros válidos.');
  }
  return { version: 1, photos };
}
