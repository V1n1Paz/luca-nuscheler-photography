import assert from 'node:assert/strict';
import { test } from 'node:test';
import { galleryPolicy, publicGalleryId, validatePublicCatalog } from '../scripts/gallery-build.ts';
import { fromImageKitFile } from '../scripts/imagekit-photo.ts';
import { parseGalleryCatalog } from '../src/libs/gallery/catalog.ts';
import { filterGalleryPhotos } from '../src/libs/gallery/filters.ts';
import { galleryImageProps, getGallerySources } from '../src/libs/gallery/imageSources.ts';
import { createGalleryLoader } from '../src/libs/gallery/loader.ts';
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

test('miniaturas e ampliações usam apenas variantes nomeadas, com larguras reais', () => {
  const item = photo();
  const thumb = galleryImageProps(item, 'demo', 'thumbnail');
  const full = galleryImageProps(item, 'demo', 'lightbox');
  assert.match(thumb.src, /tr:n-gallery_640\//);
  assert.match(full.src, /tr:n-gallery_1200\//);
  assert.doesNotMatch(thumb.srcSet, /gallery_(1600|2048)/);
  assert.match(full.srcSet, /gallery_1600\/.* 1280w$/);
  assert.equal(thumb.srcSet.split(', ').length, 4);
  assert.notEqual(thumb.sizes, full.sizes);
  const portrait = galleryImageProps({ ...item, width: 800, height: 1200 }, 'demo', 'lightbox');
  assert.match(portrait.sizes, /80vh \* 800 \/ 1200/);
  assert.match(portrait.sizes, /70svh \* 800 \/ 1200/);
  assert.deepEqual([thumb.width, thumb.height], [1280, 893]);
  const small = galleryImageProps({ ...item, width: 350 }, 'demo', 'lightbox');
  assert.equal(small.srcSet, small.src + ' 350w');
  for (const invalid of ['public_exemplo', 'private_exemplo', 'https://example.org', '']) {
    assert.throws(() => galleryImageProps(item, invalid, 'thumbnail'));
  }
});

test('navegação e filtros compartilham uma leitura, com revalidação após cinco minutos', async t => {
  let now = 1000;
  t.mock.method(Date, 'now', () => now);
  const item = photo();
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ version: 1, photos: [{ ...item, extra: 'descartar' }] }));
  const loader = createGalleryLoader('/gallery.json');
  assert.equal(loader.current(), undefined);
  const [first, next] = await Promise.all([loader.load(), loader.load()]);
  assert.equal(first, next);
  assert.deepEqual(first.photos, [item]);
  assert.equal(filterGalleryPhotos((await loader.load()).photos, 'birds').length, 1);
  assert.equal(filterGalleryPhotos((await loader.load()).photos, 'flora').length, 0);
  assert.equal(fetch.mock.callCount(), 1);
  const [path, options] = fetch.mock.calls[0].arguments;
  assert.equal(path, '/gallery.json');
  assert.equal(options?.mode, 'same-origin');
  assert.equal(options?.credentials, 'omit');
  assert.equal(options?.cache, 'no-cache');
  now += 300000;
  assert.equal(loader.current(), undefined);
  await loader.load();
  assert.equal(fetch.mock.callCount(), 2);
});

test('a galeria permite nova tentativa após falhas e aceita um catálogo vazio', async t => {
  const loader = createGalleryLoader('/gallery.json');
  const responses = [
    new Response(null, { status: 503 }),
    Response.json({ version: 1, photos: [photo()] }, { status: 206 }),
    new Response('<html>página inicial</html>'),
    Response.json({ version: 1, photos: [{}] }),
    Response.json({ version: 1, photos: [] }),
  ];
  t.mock.method(globalThis, 'fetch', async () => responses.shift()!);
  while (responses.length > 1) {
    await assert.rejects(loader.load());
    assert.equal(loader.current(), undefined);
  }
  assert.deepEqual(await loader.load(), { version: 1, photos: [] });
});

test('uma queda de conexão após a expiração permite nova leitura sem reexibir fotos retiradas', async t => {
  let now = 1000;
  t.mock.method(Date, 'now', () => now);
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () => {
    calls++;
    if (calls === 2) throw new TypeError('offline');
    return Response.json({ version: 1, photos: calls === 1 ? [photo()] : [] });
  });
  const loader = createGalleryLoader('/gallery.json');
  assert.equal((await loader.load()).photos.length, 1);
  now += 300000;
  await assert.rejects(loader.load(), /offline/);
  assert.equal(loader.current(), undefined);
  assert.deepEqual((await loader.load()).photos, []);
  assert.equal(calls, 3);
});

test('a configuração pública recusa chaves sem revelar o conteúdo no erro', () => {
  assert.equal(publicGalleryId({ VITE_IMAGEKIT_ID: ' demo ' }), 'demo');
  assert.equal(publicGalleryId({ IMAGEKIT_PRIVATE_KEY: 'private_ficticia' }), undefined);
  for (const env of [
    { VITE_IMAGEKIT_ID: 'private_ficticia' },
    { VITE_IMAGEKIT_ID: 'public_ficticia' },
    { VITE_IMAGEKIT_ID: 'https://ik.imagekit.io/ficticia/' },
    { VITE_IMAGEKIT_PRIVATE_KEY: 'ficticia' },
    { VITE_OUTRA: 'private_ficticia' },
  ]) {
    assert.throws(() => publicGalleryId(env), (e: unknown) =>
      e instanceof Error && !e.message.includes('ficticia'));
  }
});

test('build recusa propriedades extras, duplicatas e dados internos até em catálogos parcialmente válidos', () => {
  const item = photo();
  const valid = { version: 1, photos: [item] };
  validatePublicCatalog(JSON.stringify(valid));
  validatePublicCatalog(JSON.stringify({ version: 1, photos: [] }));
  for (const input of [
    'segredo-interno',
    JSON.stringify({ ...valid, internal: 'segredo-interno' }),
    JSON.stringify({ ...valid, photos: [item, item] }),
    JSON.stringify({ ...valid, photos: [item, file] }),
    JSON.stringify({ ...valid, photos: [{ ...item, embeddedMetadata: file.embeddedMetadata }] }),
    JSON.stringify({ ...valid, photos: [{ ...item, title: 'private_1234567890abcdef' }] }),
  ]) {
    assert.throws(() => validatePublicCatalog(input), (e: unknown) =>
      e instanceof Error && !/segredo|coordenadas|private_/.test(e.message));
  }
});

test('a política de produção acompanha as seis variantes e preserva as imagens da página inicial', () => {
  const csp = galleryPolicy('demo');
  const images = csp.split('; ').find(part => part.startsWith('img-src '))!.split(' ');
  assert.ok(images.includes('https://images.unsplash.com'));
  const prefixes = images.filter(value => value.startsWith('https://ik.imagekit.io'));
  assert.equal(prefixes.length, 6);
  const sources = getGallerySources({ ...photo(), width: 3000 }, 'demo', 'lightbox');
  for (const { url } of sources) assert.ok(prefixes.some(prefix => url.startsWith(prefix)));
  for (const path of [
    'outra/tr:n-gallery_400/portfolio/public/', 'demo/tr:n-gallery_400/portfolio/preparation/',
    'demo/portfolio/public/', 'demo/tr:w-400/portfolio/public/',
  ]) {
    assert.equal(prefixes.some(prefix => ('https://ik.imagekit.io/' + path).startsWith(prefix)), false);
  }
  assert.ok(csp.includes("script-src 'self';"));
  assert.ok(csp.includes("connect-src 'self';"));
  assert.doesNotMatch(galleryPolicy(), /imagekit\.io/);
  assert.throws(() => galleryPolicy("demo; script-src *"));
});
