import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test, type TestContext } from 'node:test';
import { checkGalleryDigest, syncGallery } from '../scripts/gallery-sync.ts';
import { getList, ImageKitError } from '../scripts/imagekit-api.ts';
import { parseGalleryCatalog } from '../src/libs/gallery/catalog.ts';

const key = 'private_ficticia';
const folder = '/portfolio/public/';

function file(id: number) {
  const name = String(id).padStart(4, '0') + '.jpg';
  return {
    fileId: 'interno-' + id, versionInfo: { id: 'interno-v1' }, name, filePath: folder + name,
    type: 'file', fileType: 'image', mime: 'image/jpeg', width: 1200, height: 800,
    isPrivateFile: true, isPublished: true, embeddedMetadata: { GPS: 'interno' },
  };
}

async function workspace(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), 'gallery-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const path = join(dir, 'gallery.json');
  return { dir, path, read: () => readFile(path, 'utf8') };
}

test('pagina até o fim, confirma as alterações e evita regravar o mesmo catálogo', async t => {
  const { path, read, dir } = await workspace(t);
  const files = Array.from({ length: 200 }, (_, i) => file(i));
  const requests: { url: URL, options: RequestInit }[] = [];
  t.mock.method(globalThis, 'fetch', async (url: URL, options: RequestInit) => {
    requests.push({ url, options });
    const start = Number(url.searchParams.get('skip'));
    return Response.json(files.slice(start, start + 100));
  });
  const result = await syncGallery(key, path);
  assert.partialDeepStrictEqual(result, { changed: true, included: 200, ignored: 0, added: 200, updated: 0, removed: 0 });
  assert.equal(result.review.uncategorized, 200);
  const before = await stat(path);
  assert.equal((await syncGallery(key, path)).changed, false);
  assert.equal((await stat(path)).mtimeMs, before.mtimeMs);
  assert.equal(parseGalleryCatalog(JSON.parse(await read())).photos.length, 200);
  assert.deepEqual(await readdir(dir), ['gallery.json']);
  assert.equal(requests.length, 9);
  for (const [i, { url, options }] of requests.entries()) {
    assert.equal(url.origin + url.pathname, 'https://api.imagekit.io/v1/files');
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      type: 'file', fileType: 'image', sort: 'ASC_NAME', path: folder, limit: '100', skip: String(i % 3 * 100),
    });
    assert.equal(options.method, 'GET');
    assert.equal(options.redirect, 'error');
    assert.deepEqual(options.headers, { Authorization: 'Basic ' + Buffer.from(key + ':').toString('base64') });
  }
});

test('simula sem escrever, filtra o escopo e publica só os dados permitidos em ordem estável', async t => {
  const { path, read, dir } = await workspace(t);
  const files = [
    { ...file(2), tags: ['birds', 'interno'], customMetadata: { photoTitle: ' Arara ', segredo: 'interno' } },
    file(1), { ...file(3), isPrivateFile: false }, { ...file(4), isPublished: false },
    { ...file(5), filePath: '/portfolio/preparation/0005.jpg' },
    { ...file(6), filePath: folder + 'sub/0006.jpg' },
    { ...file(7), filePath: folder + 'teste.svg', name: 'teste.svg', mime: 'image/svg+xml' },
  ];
  t.mock.method(globalThis, 'fetch', async () => Response.json(files.reverse()));
  const dry = await syncGallery(key, path, true);
  assert.deepEqual(await readdir(dir), []);
  assert.partialDeepStrictEqual(dry, { changed: true, included: 2, ignored: 5, added: 2, updated: 0, removed: 0 });
  assert.deepEqual(dry.review, {
    byCategory: { birds: 1, mammals: 0, landscapes: 0, flora: 0, macro: 0, aerials: 0 },
    uncategorized: 1, unknownTags: 1, unprotected: 1, unpublished: 1, outsideFolder: 2, unsupported: 1,
    rejectedFields: { photoTitle: 0, photoDescription: 0, photoLocation: 0, photoDate: 0 },
  });
  assert.deepEqual(await syncGallery(key, path), dry);
  const content = await read();
  assert.doesNotMatch(content, /interno|private_ficticia|filePath|GPS|customMetadata|review|unknownTags/);
  const { photos } = parseGalleryCatalog(JSON.parse(content));
  assert.deepEqual(photos.map(p => p.fileName), ['0001.jpg', '0002.jpg']);
  assert.deepEqual(photos[0].tags, []);
  assert.equal(photos[1].title, 'Arara');
  assert.deepEqual(photos[1].tags, ['birds']);
});

test('revisão separa campos vazios dos inválidos e conta cada foto uma vez por categoria', async t => {
  const { path, dir } = await workspace(t);
  t.mock.method(globalThis, 'fetch', async () => Response.json([
    { ...file(1), tags: [' Birds ', 'birds', 'MACRO'], customMetadata: {
      photoTitle: '   ', photoLocation: null, photoDescription: '', photoDate: '2024-02-29',
    } },
    { ...file(2), tags: ['aves', 'interno'], customMetadata: {
      photoTitle: 'x'.repeat(121), photoLocation: 'x'.repeat(161),
      photoDescription: 'x'.repeat(1501), photoDate: '2025-02-29',
    } },
    file(3),
  ]));
  const { review, included } = await syncGallery(key, path, true);
  assert.equal(included, 3);
  assert.equal(review.unknownTags, 1);
  assert.equal(review.uncategorized, 2);
  assert.equal(review.byCategory.birds, 1);
  assert.equal(review.byCategory.macro, 1);
  assert.deepEqual(review.rejectedFields, {
    photoTitle: 1, photoDescription: 1, photoLocation: 1, photoDate: 1,
  });
  assert.doesNotMatch(JSON.stringify(review), /interno|aves|\.jpg|2025-02-29/);
  assert.deepEqual(await readdir(dir), []);
});

test('avisos de revisão não alteram o JSON nem a referência do CI', async t => {
  const { path, dir, read } = await workspace(t);
  const digest = join(dir, 'gallery.sha256');
  const tags = ['flora'];
  t.mock.method(globalThis, 'fetch', async () => Response.json([{ ...file(1), tags }]));
  await syncGallery(key, path);
  await checkGalleryDigest(key, digest);
  const before = await read();
  tags.push('tag-desconhecida');
  const result = await syncGallery(key, path);
  assert.equal(result.changed, false);
  assert.equal(result.review.unknownTags, 1);
  assert.equal((await checkGalleryDigest(key, digest)).changed, false);
  assert.equal(await read(), before);
});

test('compara edições por ID e só remove a última foto após confirmar a galeria vazia', async t => {
  const { path, read } = await workspace(t);
  let files: unknown[] = [file(1), file(2)];
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json(files));
  await syncGallery(key, path);
  files = [{ ...file(2), customMetadata: { photoLocation: 'Pantanal' } }, file(3)];
  assert.partialDeepStrictEqual(await syncGallery(key, path), {
    changed: true, included: 2, ignored: 0, added: 1, updated: 1, removed: 1,
  });
  files = [];
  assert.equal((await syncGallery(key, path)).removed, 2);
  assert.deepEqual(JSON.parse(await read()), { version: 1, photos: [] });
  assert.equal(fetch.mock.callCount(), 6);
});

test('preserva o catálogo em caso de falha, página repetida ou respostas divergentes', async t => {
  const { path, read, dir } = await workspace(t);
  let response = () => Response.json([file(1)]);
  t.mock.method(globalThis, 'fetch', async () => response());
  await syncGallery(key, path);
  const before = await read();
  const fullPage = Array.from({ length: 100 }, (_, i) => file(i));
  for (const pages of [
    [Response.json([]), Response.json([file(1)])],
    [Response.json([]), new Response('interno', { status: 403 })],
    [Response.json(fullPage), Response.json(fullPage)],
    [Response.json(fullPage), new Response('interno', { status: 401 })],
    [Response.json([file(1), { ...file(1), fileId: 'outro' }])],
    [Response.json([file(1), { ...file(2), versionInfo: null }])],
    [Response.json([{ ...file(1), isPublished: undefined }])],
    [Response.json([null])], [Response.json({ erro: 'interno' })], [new Response('interno')],
  ]) {
    response = () => pages.shift()!;
    await assert.rejects(syncGallery(key, path), (error: unknown) =>
      error instanceof ImageKitError && !/interno|private_ficticia/.test(error.message));
    assert.equal(await read(), before);
    assert.equal(pages.length, 0);
  }
  assert.deepEqual(await readdir(dir), ['gallery.json']);
});

test('preserva edições locais concorrentes', async t => {
  const { path, read } = await workspace(t);
  t.mock.method(globalThis, 'fetch', async () => {
    await writeFile(path, 'edição local');
    return Response.json([file(1)]);
  });
  await assert.rejects(syncGallery(key, path), /mudou durante a leitura/);
  assert.equal(await read(), 'edição local');
});

test('CI guarda só o SHA-256 do JSON local e reconhece edições e reversões', async t => {
  const { path, dir, read } = await workspace(t);
  const digest = join(dir, 'gallery.sha256');
  let title = 'Arara';
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    Response.json([{ ...file(1), customMetadata: { photoTitle: title } }]));

  assert.deepEqual(await checkGalleryDigest(key, digest), { initial: true, changed: true });
  assert.deepEqual(await readdir(dir), ['gallery.sha256']);
  const first = await readFile(digest, 'utf8');
  assert.match(first, /^[a-f0-9]{64}$/);
  assert.deepEqual(await checkGalleryDigest(key, digest), { initial: false, changed: false });
  assert.equal(fetch.mock.callCount(), 3);

  title = 'Arara-azul';
  assert.deepEqual(await checkGalleryDigest(key, digest), { initial: false, changed: true });
  assert.notEqual(await readFile(digest, 'utf8'), first);
  title = 'Arara';
  assert.deepEqual(await checkGalleryDigest(key, digest), { initial: false, changed: true });
  assert.equal(await readFile(digest, 'utf8'), first);
  await syncGallery(key, path);
  assert.equal(first, createHash('sha256').update(await read()).digest('hex'));
});

test('CI rejeita cache corrompido e preserva a referência se a confirmação falhar', async t => {
  const { dir } = await workspace(t);
  const digest = join(dir, 'gallery.sha256');
  const pages = [Response.json([file(1)]), Response.json([])];
  t.mock.method(globalThis, 'fetch', async () => pages.shift()!);
  await writeFile(digest, 'inválido');
  await assert.rejects(checkGalleryDigest(key, digest), /Resumo inválido/);
  assert.equal(pages.length, 2);
  const previous = 'a'.repeat(64);
  await writeFile(digest, previous);
  await assert.rejects(checkGalleryDigest(key, digest), /divergiram/);
  assert.equal(await readFile(digest, 'utf8'), previous);
});

test('recusa chaves inválidas antes da consulta e limita as tentativas em HTTP 429', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', async () =>
    new Response('interno', { status: 429, headers: { 'X-RateLimit-Reset': '1' } }));
  for (const invalid of ['', 'public_exemplo', 'abc:def', 'a b']) {
    await assert.rejects(getList('files', invalid), /chave privada/);
  }
  assert.equal(fetch.mock.callCount(), 0);
  await assert.rejects(getList('files', key), /HTTP 429/);
  assert.equal(fetch.mock.callCount(), 3);
});

test('repete uma consulta após HTTP 503 sem propagar o conteúdo do erro', async t => {
  let attempts = 0;
  t.mock.method(globalThis, 'fetch', async () =>
    ++attempts === 1 ? new Response('interno', { status: 503 }) : Response.json([]));
  assert.deepEqual(await getList('files', key), []);
  assert.equal(attempts, 2);
});
