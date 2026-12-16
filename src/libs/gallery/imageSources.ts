import { galleryFolder, galleryWidths, type GalleryPhoto, type GallerySource } from '../../data/gallery.ts';
import { isGalleryFileName, isGalleryToken } from './validation.ts';

// accountId deve vir da configuração pública do site, nunca do manifesto.
export function getGallerySources(
  photo: GalleryPhoto,
  accountId: string,
  display: 'thumbnail' | 'lightbox',
): GallerySource[] {
  if (!isGalleryToken(accountId) || !isGalleryFileName(photo.fileName) ||
      !isGalleryToken(photo.revision)) {
    throw new Error('Endereço de fotografia inválido.');
  }

  const endpoint = 'https://ik.imagekit.io/' + accountId;
  const path = galleryFolder + encodeURIComponent(photo.fileName) + '?v=' + photo.revision;
  const sources: GallerySource[] = [];
  for (const width of galleryWidths) {
    if (display === 'thumbnail' && width > 1200) break;
    sources.push({
      url: endpoint + '/tr:n-gallery_' + width + path,
      width: Math.min(width, photo.width),
    });

    if (width >= photo.width) break;
  }
  return sources;
}
