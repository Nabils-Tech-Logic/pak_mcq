import { absoluteUrl } from "@/data/siteConfig";
import { getPublicSitemapPaths } from "@/seo/getPublicSitemapPaths";
import { getDailyFeed } from "@/lib/dailyCurrentAffairs";
import { getStudyItems } from "@/lib/studyResources";
import { studyResourcePages } from "@/data/studyResources";
import { blogPostList } from "@/data/blogPosts";
import { monthlyCaPageList } from "@/data/monthlyCurrentAffairs";
import { examCategoryMap } from "@/data/siteStructure";
import { redirectSources } from "@/data/redirects.mjs";

/**
 * sitemap.xml — generated at build time (force-static) from the route files plus live data:
 * - static/pillar routes with lastModified = last git commit of the files that render them
 * - blog posts with their dateModified
 * - /category/* pages that have published MCQs (lowercase slugs), lastModified = newest MCQ
 * - /jobs with the newest job date
 * - /current-affairs/daily with the date of the newest item it lists
 * Excluded: auth/account pages, noindex pages, redirect sources, 404s.
 * The protocol limit is 50,000 URLs; if this list ever passes MAX_URLS, split it with
 * generateSitemaps(). The build logs a warning when that happens.
 */
export const dynamic = "force-static";

const MAX_URLS = 5000;
const HUBS = new Set(["/government-exams", "/mcqs", "/past-papers", "/online-tests", "/jobs", "/current-affairs"]);

function apiBase() {
  return (process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api").replace(/\/$/, "");
}

async function getJson(path) {
  try {
    const res = await fetch(`${apiBase()}${path}`, { cache: "no-store", signal: AbortSignal.timeout(30000) });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

const maxDate = (dates) => {
  const valid = dates.map((d) => new Date(d)).filter((d) => !Number.isNaN(d.getTime()));
  return valid.length ? new Date(Math.max(...valid)) : undefined;
};

/** Category pages with at least one approved MCQ (same matching rule as the API: slug or name, incl. direct children). */
async function categoryEntries() {
  const [categories, mcqResponse] = await Promise.all([getJson("/categories/all"), getJson("/mcqs/all")]);
  if (!Array.isArray(categories) || !Array.isArray(mcqResponse?.data)) {
    console.warn("[sitemap] Category data unavailable — /category/* URLs omitted from this build.");
    return [];
  }
  const byValue = new Map();
  for (const m of mcqResponse.data) {
    const key = String(m.category || "").trim().toLowerCase();
    if (!byValue.has(key)) byValue.set(key, []);
    byValue.get(key).push(m.updatedAt || m.createdAt);
  }
  const idOf = (v) => (v && typeof v === "object" ? String(v._id) : v ? String(v) : null);

  const out = [];
  for (const cat of categories) {
    const slug = String(cat.slug || "").toLowerCase();
    if (!slug || slug !== cat.slug || redirectSources.has(`/category/${slug}`)) continue;
    const children = categories.filter((c) => idOf(c.parent) === String(cat._id));
    if (!cat.parent && children.length > 0) continue; // top-level grouping → noindex on the page
    const group = [cat, ...children];
    const values = new Set(group.flatMap((c) => [String(c.slug || "").toLowerCase(), String(c.name || "").trim().toLowerCase()]));
    const dates = [...values].flatMap((v) => byValue.get(v) || []);
    if (dates.length === 0) continue;
    out.push({ path: `/category/${slug}`, lastModified: maxDate(dates) });
  }
  for (const slug of Object.keys(examCategoryMap)) {
    if (slug === "kppsc-exams") out.push({ path: `/category/${slug}` });
  }
  return out;
}

export default async function sitemap() {
  const [categories, jobs, dailyFeed] = await Promise.all([
    categoryEntries(),
    getJson("/jobs/all"),
    getDailyFeed().catch(() => null),
  ]);
  // /study-resources pages: lastModified = newest real item on the page.
  const studyNewest = Object.fromEntries(
    await Promise.all(
      Object.entries(studyResourcePages).map(async ([slug, cfg]) => [cfg.path, (await getStudyItems(slug).catch(() => null))?.newest])
    )
  );
  const jobDates = Array.isArray(jobs?.data) ? jobs.data.map((j) => j.updatedAt || j.createdAt) : [];

  const entries = [
    ...getPublicSitemapPaths().map((e) => ({ path: e.path, lastModified: e.lastModified ? new Date(e.lastModified) : undefined })),
    ...blogPostList.map((p) => ({ path: `/blog/${p.slug}`, lastModified: new Date(p.dateModified || p.datePublished) })),
    ...monthlyCaPageList.map((p) => ({ path: `/current-affairs/${p.slug}`, lastModified: new Date(p.dateModified) })),
    ...categories,
  ];

  const byPath = new Map();
  for (const e of entries) {
    if (e.path === "/jobs") e.lastModified = maxDate(jobDates) || e.lastModified;
    if (e.path === "/current-affairs/daily") e.lastModified = maxDate([dailyFeed?.newest].filter(Boolean)) || e.lastModified;
    if (studyNewest[e.path]) e.lastModified = maxDate([studyNewest[e.path]]) || e.lastModified;
    byPath.set(e.path, { ...byPath.get(e.path), ...e, lastModified: e.lastModified || byPath.get(e.path)?.lastModified });
  }

  if (byPath.size > MAX_URLS) {
    console.warn(`[sitemap] ${byPath.size} URLs — split the sitemap with generateSitemaps().`);
  }

  return [...byPath.values()].map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: path === "/" || HUBS.has(path) || path.startsWith("/category/") ? "daily" : "weekly",
    priority: path === "/" ? 1 : HUBS.has(path) ? 0.9 : path.startsWith("/category/") ? 0.8 : 0.7,
  }));
}
