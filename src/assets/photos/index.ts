import type { ImageMetadata } from 'astro';
import type { PhotoKey } from '../../content/types';

export type { PhotoKey } from '../../content/types';

export const photos: Record<
  PhotoKey,
  { src: ImageMetadata; alt: string; credit: string } | null
> = {
  homeHero: null,
  homeJoin: null,
  aboutStory: null,
  approachHero: null,
  involvedVolunteer: null,
  involvedPartner: null,
};

export const teamPhotos: Record<string, ImageMetadata> = {};
