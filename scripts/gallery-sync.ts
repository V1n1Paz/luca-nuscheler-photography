import { createHash, randomUUID } from 'node:crypto';
import { open, readFile, rename, unlink } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { categories } from '../src/data/categories.ts';
import { galleryFolder, type GalleryPhoto } from '../src/data/gallery.ts';
import { parseGalleryCatalog } from '../src/libs/gallery/catalog.ts';
import { isGalleryFileName, isRecord } from '../src/libs/gallery/validation.ts';
import { getList, ImageKitError } from './imagekit-api.ts';
import { fromImageKitFile } from './imagekit-photo.ts';

const pageSize = 100;

function hasValue(value: unknown) {
  return value != null && (typeof value !== 'string' || value.trim() !== '');
}

// Só contagens. O relatório não faz parte do JSON do site nem do SHA-256.
function createReview() {
  return {
    byCategory: Object.fromEntries(categories.map(({ slug }) => [slug, 0])),
    uncategorized: 0,
    unknownTags: 0,
    rejectedFields: { photoTitle: 0, photoDescription: 0, photoLocation: 0, photoDate: 0 },
    unprotected: 0,
    unsupported: 0,
    unpublished: 0,
    outsideFolder: 0,
  };
}

function reviewPhoto(review: ReturnType<typeof createReview>, file: Record<string, unknown>, photo: GalleryPhoto) {
  for (const tag of photo.tags) review.byCategory[tag]++;
  if (!photo.tags.length) review.uncategorized++;
  const unknownTag = (tag: unknown) => {
    if (!hasValue(tag)) return false;
    if (typeof tag !== 'string' || tag.length > 64) return true;
    const normalized = tag.trim().normalize('NFC').toLowerCase();
    return !photo.tags.some(slug => slug === normalized);
  };
  if (Array.isArray(file.tags) && file.tags.some(unknownTag)) {
    review.unknownTags++;
  }
  const data = isRecord(file.customMetadata) ? file.customMetadata : {};
  const fields = review.rejectedFields;
  if (hasValue(data.photoTitle) && !photo.title) fields.photoTitle++;
  if (hasValue(data.photoDescription) && !photo.description) fields.photoDescription++;
  if (hasValue(data.photoLocation) && !photo.location) fields.photoLocation++;
  if (hasValue(data.photoDate) && !photo.photoDate) fields.photoDate++;
}

async function scan(key: string) {
  const params = new URLSearchParams({
    path: galleryFolder, type: 'file', fileType: 'image', sort: 'ASC_NAME', limit: String(pageSize),
  });
  const seen = new Set<string>();
  const photos: GalleryPhoto[] = [];
  const review = createReview();
  for (let skip = 0; ; skip += pageSize) {
    params.set('skip', String(skip));
    const page = await getList('files', key, params);
    if (page.length > pageSize) throw new ImageKitError('Página maior que o limite solicitado.');
    for (const file of page) {
      if (!isRecord(file) || file.type !== 'file' || file.fileType !== 'image' ||
          typeof file.fileId !== 'string' || !file.fileId.trim() ||
          typeof file.name !== 'string' || !file.name || typeof file.filePath !== 'string' || !file.filePath) {
        throw new ImageKitError('A listagem retornou um registro de imagem incompleto.');
      }
      if (seen.has(file.fileId)) throw new ImageKitError('Imagem repetida na paginação. Repita a sincronização.');
      seen.add(file.fileId);

      // Exclusões editoriais são válidas. Uma resposta técnica incompleta não confirma uma exclusão.
      if (file.filePath !== galleryFolder + file.name) { review.outsideFolder++; continue; }
      if (file.isPrivateFile === false) { review.unprotected++; continue; }
      if (file.isPublished === false) { review.unpublished++; continue; }
      if (!isGalleryFileName(file.name)) { review.unsupported++; continue; }
      if (file.isPublished !== true || file.isPrivateFile !== true) {
        throw new ImageKitError('A API não confirmou isPublished e isPrivateFile. Verifique a listagem.');
      }
      const photo = fromImageKitFile(file);
      if (!photo) throw new ImageKitError('Confira mime, versionInfo.id e dimensões das imagens na listagem.');
      reviewPhoto(review, file, photo);
      photos.push(photo);
    }
    if (page.length < pageSize) break;
  }

  photos.sort((a, b) => a.fileName < b.fileName ? -1 : a.fileName > b.fileName ? 1 : 0);
  const catalog = parseGalleryCatalog({ version: 1, photos });
  if (catalog.photos.length !== photos.length) throw new ImageKitError('Catálogo com registros inválidos ou duplicados.');
  const content = JSON.stringify(catalog) + '\n';
  return { catalog, ignored: seen.size - photos.length, content, digest: sha256(content), review };
}

function sha256(content: string) {
  return createHash('sha256').update(content).digest('hex');
}

async function confirmedScan(key: string, previousDigest?: string) {
  const result = await scan(key);
  const changed = result.digest !== previousDigest;
  if (changed) {
    // A paginação por deslocamento pode omitir arquivos durante uma alteração no painel.
    const confirmation = await scan(key);
    if (confirmation.content !== result.content || confirmation.ignored !== result.ignored) {
      throw new ImageKitError('As duas leituras da galeria divergiram. Tente novamente após as edições.');
    }
  }
  return { ...result, changed };
}

// No CI, a única informação persistida entre execuções é o SHA-256 do catálogo.
export async function checkGalleryDigest(key: string, digestPath: string) {
  const previous = await readPrevious(digestPath);
  if (previous !== undefined && !/^[a-f0-9]{64}$/.test(previous)) {
    throw new ImageKitError('Resumo inválido. Remova o cache da galeria e execute novamente.');
  }
  const { digest, changed } = await confirmedScan(key, previous);
  if (changed) await replaceFile(digestPath, digest);
  return { changed, initial: previous === undefined };
}

async function readPrevious(destination: string) {
  try {
    return await readFile(destination, 'utf8');
  } catch (error) {
    if (isRecord(error) && error.code === 'ENOENT') return;
    throw error;
  }
}

async function replaceFile(destination: string, content: string) {
  const temp = join(dirname(destination), '.gallery-' + randomUUID() + '.tmp');
  const handle = await open(temp, 'wx');
  try {
    try {
      await handle.writeFile(content);
      await handle.sync();
    } finally {
      await handle.close();
    }
    await rename(temp, destination);
  } catch (error) {
    await unlink(temp).catch(() => {});
    throw error;
  }
}

export async function syncGallery(key: string, destination: string, dryRun = false) {
  const previous = await readPrevious(destination);
  const oldPhotos = previous === undefined ? [] : parseGalleryCatalog(JSON.parse(previous)).photos;
  const { catalog, ignored, content, changed, review } = await confirmedScan(key,
    previous === undefined ? undefined : sha256(previous));
  if (changed && !dryRun) {
    if (await readPrevious(destination) !== previous) {
      throw new ImageKitError('O catálogo local mudou durante a leitura. Repita a sincronização.');
    }
    await replaceFile(destination, content);
  }

  const oldById = new Map(oldPhotos.map(photo => [photo.id, photo]));
  let added = 0;
  let updated = 0;
  for (const photo of catalog.photos) {
    const old = oldById.get(photo.id);
    if (!old) added++;
    else if (JSON.stringify(old) !== JSON.stringify(photo)) updated++;
    oldById.delete(photo.id);
  }
  return { changed, included: catalog.photos.length, ignored, added, updated, removed: oldById.size, review };
}
