// A clip's poster, and its entry in the structured data. Clip.astro draws the
// same poster, so the thumbnail search engines read is the one on the page.
import { getImage } from 'astro:assets';
import { poster, clipSrc } from './media';
import { clipDate } from './dates';
import { videoNode } from './seo';
import type { LogClip } from './content';

export async function clipPoster(id: string) {
  const p = poster(id);
  const wide = p.width > p.height;
  return getImage({ src: p, width: Math.min(p.width, wide ? 960 : 720), format: 'webp', quality: 70 });
}

/** Structured data for clips shown on a page. A clip with no date in
 *  content/page-dates.json is left out: Google requires the upload date. */
export async function clipNodes(site: URL, clips: LogClip[]) {
  const nodes = await Promise.all(
    clips.map(async (c) => {
      const uploaded = clipDate(c.id);
      if (!uploaded) return null;
      const img = await clipPoster(c.id);
      return videoNode(site, { id: c.id, title: c.data.title, shows: c.data.shows, duration: c.data.duration, poster: img.src, uploaded, src: clipSrc(c.id) });
    }),
  );
  return nodes.filter((n) => n !== null);
}
