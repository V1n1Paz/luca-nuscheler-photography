import { createHash } from 'node:crypto';
import { galleryFolder, type GalleryPhoto } from '../src/data/gallery.ts';
import { isGalleryFileName, isRecord, parseGalleryPhoto } from '../src/libs/gallery/validation.ts';

function publicToken(value: string): string {
  return createHash('sha256').update(value).digest('hex').slice(0, 32);
}


export function fromImageKitFile(file: unknown): GalleryPhoto | undefined {
  if (!isRecord(file) || file.type !== 'file' || file.fileType !== 'image' ||
      file.isPrivateFile !== true || file.isPublished !== true) return;
  if (!isGalleryFileName(file.name) || file.filePath !== galleryFolder + file.name) return;
  const extension = file.name.split('.').pop()!.toLowerCase();
  if (file.mime !== 'image/' + (extension === 'jpg' ? 'jpeg' : extension)) return;

  if (typeof file.fileId !== 'string' || !file.fileId.trim() || !isRecord(file.versionInfo) ||
      typeof file.versionInfo.id !== 'string' || !file.versionInfo.id.trim()) return;

  const metadata = isRecord(file.customMetadata) ? file.customMetadata : {};
  return parseGalleryPhoto({
    id: publicToken(file.fileId),
    // Atualizar apenas uma legenda não deve trocar a URL da fotografia.
    revision: publicToken(file.versionInfo.id),
    fileName: file.name,
    width: file.width,
    height: file.height,
    tags: file.tags,
    title: metadata.photoTitle,
    description: metadata.photoDescription,
    location: metadata.photoLocation,
    photoDate: metadata.photoDate,
  });
}
