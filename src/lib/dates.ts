// When each page was published and last changed (tools/page-dates.mjs). These
// dates reach the page, the structured data and the sitemap from this one file,
// so the three can never disagree.
import dates from '../../content/page-dates.json';

export interface PageDates {
  published: string;
  modified: string;
}

const pages = dates.pages as Record<string, PageDates>;
const clips = dates.clips as Record<string, string>;

export const pageDates = (path: string): PageDates | undefined => pages[path];
export const clipDate = (id: string): string | undefined => clips[id];

/** "7 November 2026". */
export function longDate(iso: string) {
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
