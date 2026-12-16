import type { GalleryCatalog } from '../../data/gallery.ts';
import { parseGalleryCatalog } from './catalog.ts';

const freshness = 5 * 60 * 1000;

export function createGalleryLoader(path: string) {
  let cached: GalleryCatalog | undefined;
  let expiresAt = 0;
  let pending: Promise<GalleryCatalog> | undefined;

  function current() {
    return Date.now() < expiresAt ? cached : undefined;
  }

  async function request() {
    const response = await fetch(path, {
      mode: 'same-origin',
      credentials: 'omit',
      redirect: 'error',
      cache: 'no-cache',
      signal: AbortSignal.timeout(15000),
    });
    if (response.status !== 200) throw new Error('Catálogo indisponível.');
    const catalog = parseGalleryCatalog(await response.json());
    cached = catalog;
    expiresAt = Date.now() + freshness;
    return catalog;
  }

  // Compartilha a leitura entre as rotas e as montagens do StrictMode.
  function load() {
    const catalog = current();
    if (catalog) return Promise.resolve(catalog);
    pending ??= request().finally(() => { pending = undefined; });
    return pending;
  }

  return { load, current };
}
