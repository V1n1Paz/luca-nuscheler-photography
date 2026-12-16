import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { Plugin } from 'vite';
import { galleryWidths } from '../src/data/gallery.ts';
import { parseGalleryCatalog } from '../src/libs/gallery/catalog.ts';
import { galleryVariantPrefix, isGalleryAccount } from '../src/libs/gallery/imageSources.ts';

export function publicGalleryId(env: Record<string, unknown>) {
  // Validar antes da substituição de import.meta.env pelo Vite.
  for (const [name, value] of Object.entries(env)) {
    if (!name.startsWith('VITE_') || typeof value !== 'string' || !value.trim()) continue;
    if (/^VITE_IMAGEKIT_.*(?:KEY|TOKEN|SECRET)/i.test(name) || /^private_/i.test(value.trim())) {
      throw new Error('Retire a chave do ImageKit das variáveis VITE_. Use apenas o ID público.');
    }
  }
  const id = env.VITE_IMAGEKIT_ID;
  if (id === undefined || id === '') return;
  if (typeof id !== 'string' || !isGalleryAccount(id.trim())) {
    throw new Error('VITE_IMAGEKIT_ID inválido. Informe apenas o identificador público do endpoint.');
  }
  return id.trim();
}

export function validatePublicCatalog(content: string) {
  // O JSON fica acessível diretamente, mesmo que o React ignore campos extras.
  try {
    const raw: unknown = JSON.parse(content);
    const catalog = parseGalleryCatalog(raw);
    if (isDeepStrictEqual(raw, catalog) && !/\bprivate_[A-Za-z0-9+/=_-]{16,}/i.test(JSON.stringify(catalog))) return;
  } catch {
    // Mensagens do parser podem incluir trechos do catálogo.
  }
  throw new Error('gallery.json inválido ou com dados não permitidos. Revise e gere o catálogo novamente.');
}

export function galleryPolicy(accountId?: string) {
  const variants = accountId ? galleryWidths.map(width => galleryVariantPrefix(accountId, width)) : [];
  return [
    "default-src 'self'",
    "script-src 'self'",
    "connect-src 'self'",
    ["img-src 'self' data: https://images.unsplash.com", ...variants].join(' '),
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
  ].join('; ');
}

export function galleryBuild(): Plugin {
  let policy: string | undefined;
  return {
    name: 'gallery-build',
    async configResolved(config) {
      const accountId = publicGalleryId(config.env);
      if (config.command !== 'build') return;
      policy = galleryPolicy(accountId);
      if (!config.publicDir) return;

      const content = await readFile(join(config.publicDir, 'gallery.json'), 'utf8').catch(error => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (content !== undefined) validatePublicCatalog(content);
      if (!accountId || content === undefined) {
        config.logger.warn('Galeria indisponível neste build. Confira VITE_IMAGEKIT_ID e public/gallery.json.');
      }
    },
    transformIndexHtml() {
      if (!policy) return;
      return [{
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
        injectTo: 'head-prepend',
      }];
    },
  };
}
