// Photos and clip posters by id. Content files name a photo by its id
// ("harp-front"); this finds the black and white master in src/assets.
import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.jpg', { eager: true });
const posters = import.meta.glob<{ default: ImageMetadata }>('/src/assets/posters/*.jpg', { eager: true });

function byId(map: Record<string, { default: ImageMetadata }>, folder: string, id: string): ImageMetadata {
  const hit = map[`/src/assets/${folder}/${id}.jpg`];
  if (!hit) throw new Error(`No ${folder.slice(0, -1)} "${id}" in src/assets/${folder}. Run npm run media.`);
  return hit.default;
}

export const photo = (id: string) => byId(photos, 'photos', id);
export const poster = (id: string) => byId(posters, 'posters', id);
export const clipSrc = (id: string) => `/media/clips/${id}.mp4`;

/** Widest a photo should be shown on a 2x screen without upscaling. */
export function maxDisplayWidth(img: ImageMetadata) {
  return Math.round(img.width / 1.75);
}
