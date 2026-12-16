import type { CategorySlug } from './photos.ts';

export const galleryFolder = '/portfolio/public/';
export const galleryWidths = [400, 640, 800, 1200, 1600, 2048] as const;


export interface GalleryPhoto {
  readonly id: string;
  readonly fileName: string;
  readonly revision: string;
  readonly width: number;
  readonly height: number;
  readonly tags: readonly CategorySlug[];
  readonly title?: string;
  readonly description?: string;
  readonly location?: string;
  readonly photoDate?: string; // Data civil YYYY-MM-DD.
}

export interface GalleryCatalog {
  readonly version: 1;
  readonly photos: readonly GalleryPhoto[];
}

export interface GallerySource {
  readonly url: string;
  readonly width: number;
}
