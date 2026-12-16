import { categories } from '../../data/categories.ts';
import type { GalleryPhoto } from '../../data/gallery.ts';
import type { CategorySlug } from '../../data/photos.ts';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isGalleryFileName(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 255 && !value.includes('..') &&
    /^[\p{L}\p{N}][\p{L}\p{M}\p{N} _.-]*\.(?:jpe?g|webp|png)$/iu.test(value);
}

export function isGalleryToken(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(value);
}

function isDimension(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 && value <= 65535;
}

function optionalText(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== 'string') return;
  const text = value.trim().normalize('NFC');
  if (text && text.length <= maxLength) return text;
}

function normalizeTags(value: unknown): CategorySlug[] {
  if (!Array.isArray(value)) return [];
  const tags = new Set<string>();
  for (const tag of value) {
    if (typeof tag === 'string' && tag.length <= 64) {
      tags.add(tag.trim().normalize('NFC').toLowerCase());
    }
  }
  // A ordem das categorias é estável mesmo quando o painel reordena as tags.
  return categories.map(({ slug }) => slug).filter(slug => tags.has(slug));
}

export function normalizePhotoDate(value: unknown): string | undefined {
  if (typeof value !== 'string') return;
  const text = value.trim();
  // Preserva o dia editorial da entrada ISO, independentemente do fuso do visitante.
  if (!/^\d{4}-\d{2}-\d{2}(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d))?$/.test(text)) return;
  const day = text.slice(0, 10);
  const date = new Date(day + 'T00:00:00Z');
  if (date.getUTCFullYear() > 0 && date.toISOString().slice(0, 10) === day) return day;
}

export function formatPhotoDate(value: string | undefined, language: 'pt' | 'en'): string | undefined {
  const day = normalizePhotoDate(value);
  if (!day) return;
  return new Intl.DateTimeFormat(language === 'pt' ? 'pt-BR' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(day + 'T00:00:00Z'));
}

export function parseGalleryPhoto(value: unknown): GalleryPhoto | undefined {
  if (!isRecord(value)) return;
  const { id, revision, fileName, width, height } = value;
  if (!isGalleryToken(id) || !isGalleryToken(revision) || !isGalleryFileName(fileName) ||
      !isDimension(width) || !isDimension(height)) return;

  const title = optionalText(value.title, 120);
  const description = optionalText(value.description, 1500);
  const location = optionalText(value.location, 160);
  const photoDate = normalizePhotoDate(value.photoDate);

  // Copiar apenas campos conhecidos. O conteúdo editorial é texto simples para JSX.
  return {
    id, revision, fileName, width, height,
    tags: normalizeTags(value.tags),
    ...(title && { title }),
    ...(description && { description }),
    ...(location && { location }),
    ...(photoDate && { photoDate }),
  };
}
