import { galleryFolder, galleryWidths, type GalleryPhoto, type GallerySource } from '../../data/gallery.ts';
import { isGalleryFileName, isGalleryToken } from './validation.ts';

// Mesma lista de variantes para o navegador e para a política do build.
export function galleryVariantPrefix(accountId: string, width: typeof galleryWidths[number]) {
  if (!isGalleryAccount(accountId)) throw new Error('Conta da galeria inválida.');
  return 'https://ik.imagekit.io/' + accountId + '/tr:n-gallery_' + width + galleryFolder;
}

// accountId deve vir da configuração pública do site, nunca do manifesto.
export function getGallerySources(
  photo: GalleryPhoto,
  accountId: string,
  display: 'thumbnail' | 'lightbox',
): GallerySource[] {
  if (!isGalleryFileName(photo.fileName) || !isGalleryToken(photo.revision)) {
    throw new Error('Endereço de fotografia inválido.');
  }

  const path = encodeURIComponent(photo.fileName) + '?v=' + photo.revision;
  const sources: GallerySource[] = [];
  for (const width of galleryWidths) {
    if (display === 'thumbnail' && width > 1200) break;
    sources.push({
      url: galleryVariantPrefix(accountId, width) + path,
      width: Math.min(width, photo.width),
    });

    if (width >= photo.width) break;
  }
  return sources;
}

export function isGalleryAccount(value: unknown): value is string {
  return isGalleryToken(value) && !/^(?:private|public)_/i.test(value);
}

export function galleryImageProps(
  photo: GalleryPhoto,
  accountId: string,
  display: 'thumbnail' | 'lightbox',
) {
  const sources = getGallerySources(photo, accountId, display);
  const thumbnail = display === 'thumbnail';
  const fallback = sources.find(source => source.width >= (thumbnail ? 640 : 1200)) ?? sources.at(-1)!;
  // Com object-fit: contain, a altura máxima também limita a largura visível.
  const ratio = photo.width + ' / ' + photo.height;
  const sizes = thumbnail
    ? '(min-width: 1024px) calc((min(100vw, 80rem) - 6.5rem) / 3), (min-width: 640px) calc((100vw - 5.25rem) / 2), calc(100vw - 2.5rem)'
    : `(min-width: 640px) min(62rem, 100vw - 3.5rem, 80vh * ${ratio}), min(100vw - 2.5rem, 70svh * ${ratio}), calc(100vw - 2.5rem)`;
  return {
    src: fallback.url,
    srcSet: sources.map(({ url, width }) => url + ' ' + width + 'w').join(', '),
    sizes,
    width: photo.width,
    height: photo.height,
  };
}
