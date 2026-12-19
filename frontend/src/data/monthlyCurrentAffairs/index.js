/**
 * Monthly current affairs MCQ pages: /current-affairs/<slug>.
 * To add a month: create a data file like december2026.js and add it to the list below.
 * Newest month first.
 */
import { december2026 } from "./december2026";

export const monthlyCaPageList = [december2026];

export const monthlyCaPages = Object.fromEntries(monthlyCaPageList.map((p) => [p.slug, p]));

export function getMonthlyCaPage(slug) {
  return monthlyCaPages[slug?.toLowerCase()] ?? null;
}

/** Links for hubs and related blocks, newest first. */
export const monthlyCaLinks = monthlyCaPageList.map((p) => ({
  name: p.linkLabel,
  path: `/current-affairs/${p.slug}`,
}));
