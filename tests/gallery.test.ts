import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fromImageKitFile } from '../scripts/imagekit-photo.ts';
import { parseGalleryCatalog } from '../src/libs/gallery/catalog.ts';
import { filterGalleryPhotos } from '../src/libs/gallery/filters.ts';
import { getGallerySources } from '../src/libs/gallery/imageSources.ts';
import { formatPhotoDate, normalizePhotoDate, parseGalleryPhoto } from '../src/libs/gallery/validation.ts';

const file = {
  fileId: 'id-administrativo', versionInfo: { id: 'versao-interna' },
  name: 'Garça azul.jpg', filePath: '/portfolio/public/Garça azul.jpg',
  type: 'file', fileType: 'image', mime: 'image/jpeg', width: 1280, height: 893,
  isPrivateFile: true, isPublished: true,
  tags: [' MACRO ', null, 'Birds', 'birds', 'interno', ''],
  customMetadata: {
    photoTitle: '  Garça  ', photoDate: '2024-02-29T00:00:00.000Z',
    photoDescription: 'Em voo', photoLocation: 'Pantanal', internal: 'segredo',
  },
  embeddedMetadata: { GPS: 'coordenadas' }, url: 'https://example.org/privado',
  AITags: ['flora'], createdAt: '2026-10-15T00:00:00Z',
};

function photo() {
  const result = fromImageKitFile(file);
  assert.ok(result);
  return result;
}

test('só os dados públicos permitidos sobrevivem à conversão e à leitura do JSON', () => {
  const item = photo();
  const catalog = parseGalleryCatalog(JSON.parse(JSON.stringify({
    version: 1, photos: [{ ...item, url: file.url, ...file.embeddedMetadata }], token: 'segredo',
  })));
  assert.deepEqual(catalog, { version: 1, photos: [{
    id: item.id, revision: item.revision, fileName: file.name, width: 1280, height: 893,
    title: 'Garça', location: 'Pantanal', description: 'Em voo', photoDate: '2024-02-29',
    tags: ['birds', 'macro'],
  }] });
  assert.notEqual(item.id, file.fileId);
  assert.notEqual(item.revision, file.versionInfo.id);
});

test('rejeita arquivos fora do escopo ou sem confirmação de privacidade, tipo e versão', () => {
  for (const change of [
    { filePath: '/portfolio/preparation/' + file.name },
    { filePath: '/portfolio/public/sub/' + file.name },
    { isPrivateFile: false }, { isPrivateFile: undefined }, { isPublished: false },
    { isPublished: 'true' }, { type: 'file-version' }, { fileType: 'non-image' },
    { mime: 'image/png' }, { fileId: '' }, { versionInfo: {} }, { versionInfo: undefined },
    { width: -1 }, { height: 0 }, { width: 1.5 }, { height: Infinity },
  ]) {
    assert.equal(fromImageKitFile({ ...file, ...change }), undefined);
  }
});

test('campos opcionais inválidos são omitidos sem inventar data ou categorias', () => {
  const item = fromImageKitFile({
    ...file, tags: null,
    customMetadata: { photoDate: '2025-02-29', photoTitle: ' ', photoDescription: 123, photoLocation: 'x'.repeat(161) },
  });
  assert.ok(item);
  assert.deepEqual(item, fromImageKitFile({ ...file, tags: [], customMetadata: null }));
  assert.deepEqual(item.tags, []);
  assert.equal(item.photoDate, undefined);
  assert.equal(item.location, undefined);
});

test('a data mantém o dia escolhido, inclusive em ano bissexto e com fuso explícito', () => {
  assert.equal(normalizePhotoDate('2024-02-29T23:59:00-03:00'), '2024-02-29');
  assert.equal(formatPhotoDate('2025-08-18', 'pt'), '18 de agosto de 2025');
  assert.equal(formatPhotoDate('2025-08-18', 'en'), 'August 18, 2025');
  for (const date of ['2025-04-31', '2025-01-99', '2026-13-01', '2024-01-01T25:00:00Z', '18/08/2025', null]) {
    assert.equal(normalizePhotoDate(date), undefined);
  }
});

test('distingue catálogo vazio de inválido e isola itens malformados ou repetidos', () => {
  const item = photo();
  const empty = { version: 1, photos: [] };
  assert.deepEqual(parseGalleryCatalog(empty), empty);
  for (const input of [null, [], {}, { version: 2, photos: [] }, { version: 1, photos: [null] }]) {
    assert.throws(() => parseGalleryCatalog(input));
  }
  const photos = [null, item, { ...item, fileName: 'outro.jpg' }, { ...item, id: 'outro' }];
  assert.deepEqual(parseGalleryCatalog({ version: 1, photos }).photos, [item]);
});

test('preserva a ordem e mostra fotos sem tags apenas em Todas', () => {
  const item = photo();
  const blank = { ...item, id: 'outra', fileName: 'outra.webp', tags: [] };
  assert.deepEqual(filterGalleryPhotos([blank, item]), [blank, item]);
  assert.deepEqual(filterGalleryPhotos([blank, item], 'birds'), [item]);
  assert.deepEqual(filterGalleryPhotos([blank, item], 'macro'), [item]);
  assert.deepEqual(filterGalleryPhotos([blank, item], 'flora'), []);
});

test('bloqueia caminhos, formatos, revisões e contas não autorizados', () => {
  const item = photo();
  for (const fileName of ['../a.jpg', 'x%2fy.jpg', 'a\\b.png', 'https://site/a.jpg', 'a.svg', 'x?tr=w-1.jpg', 'x.jpg#x.jpg']) {
    assert.equal(parseGalleryPhoto({ ...item, fileName }), undefined);
    assert.throws(() => getGallerySources({ ...item, fileName }, 'demo', 'thumbnail'));
  }
  assert.throws(() => getGallerySources(item, '../outro', 'lightbox'));
  assert.throws(() => getGallerySources({ ...item, revision: 'x&tr=y' }, 'demo', 'lightbox'));
});

test('usa larguras efetivas sem duplicar candidatos menores que a variante solicitada', () => {
  const widths = (width: number) => getGallerySources({ ...photo(), width }, 'demo', 'lightbox')
    .map(source => source.width);
  assert.deepEqual(widths(250), [250]);
  assert.deepEqual(widths(1080), [400, 640, 800, 1080]);
  assert.deepEqual(widths(1200), [400, 640, 800, 1200]);
  assert.deepEqual(widths(1280), [400, 640, 800, 1200, 1280]);
  assert.deepEqual(widths(2560), [400, 640, 800, 1200, 1600, 2048]);
  assert.deepEqual(getGallerySources(photo(), 'demo', 'thumbnail').map(s => s.width), [400, 640, 800, 1200]);
});

test('só uma nova versão do arquivo altera as URLs das variantes', () => {
  const item = photo();
  const edit = fromImageKitFile({ ...file, customMetadata: { photoTitle: 'Outro título' } });
  const replace = fromImageKitFile({ ...file, versionInfo: { id: 'v2' } });
  assert.ok(edit && replace);
  assert.equal(item.id, replace.id);
  const [first] = getGallerySources(item, 'demo', 'thumbnail');
  assert.equal(first.url, 'https://ik.imagekit.io/demo/tr:n-gallery_400/portfolio/public/Gar%C3%A7a%20azul.jpg?v=' + item.revision);
  assert.equal(first.url, getGallerySources(edit, 'demo', 'thumbnail')[0].url);
  assert.notEqual(first.url, getGallerySources(replace, 'demo', 'thumbnail')[0].url);
});
