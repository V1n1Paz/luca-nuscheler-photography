import type { GalleryPhoto } from '../../data/gallery.ts';
import type { CategorySlug } from '../../data/photos.ts';

export function filterGalleryPhotos(
  photos: readonly GalleryPhoto[],
  category?: CategorySlug,
): readonly GalleryPhoto[] {
  if (!category) return photos;
  return photos.filter(photo => photo.tags.includes(category));
}
