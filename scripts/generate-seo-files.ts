import fs from 'node:fs';
import path from 'node:path';
import { SITE_CONFIG, STATIC_PUBLIC_PAGES } from '../src/content/siteConfig';
import { TUTORIAL_CATEGORIES } from '../src/content/categories';
import { TUTORIAL_ARTICLES, isPublishableTutorial } from '../src/content/tutorials';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

const CANONICAL_ORIGIN = SITE_CONFIG.url.replace(/\/+$/, '');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeCanonicalUrl(routePath: string): string {
  const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (cleanPath === '/') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}${cleanPath.replace(/\/+$/, '')}`;
}

function isValidIsoDate(dateStr: string | undefined): boolean {
  if (!dateStr) return false;
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

function maxDate(dates: string[]): string {
  const valid = dates.filter(isValidIsoDate).sort();
  return valid[valid.length - 1] ?? SITE_CONFIG.siteLastModified;
}

export function buildSitemapEntries(): SitemapEntry[] {
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const addEntry = (entry: SitemapEntry) => {
    // Enforce RajSocialBox.info canonical domain only — never include external URLs or query strings
    if (!entry.loc.startsWith(CANONICAL_ORIGIN)) return;
    if (entry.loc.includes('?') || entry.loc.includes('#')) return;
    if (seen.has(entry.loc)) return;
    seen.add(entry.loc);
    entries.push(entry);
  };

  // 1. Only genuinely published tutorials with real content (automatically excludes drafts & empty entries)
  const publishedTutorials = TUTORIAL_ARTICLES.filter(isPublishableTutorial);

  // Latest modification date across published tutorials (used to keep homepage & /tutorials fresh)
  const latestTutorialDate = maxDate([
    SITE_CONFIG.siteLastModified,
    ...publishedTutorials.map((t) => t.updatedDate),
  ]);

  // 2. Genuine public informational pages & homepage
  for (const page of STATIC_PUBLIC_PAGES) {
    const loc = normalizeCanonicalUrl(page.path);
    const lastmod =
      page.path === '/' || page.path === '/tutorials'
        ? maxDate([page.lastmod, latestTutorialDate])
        : page.lastmod;

    addEntry({
      loc,
      lastmod,
      changefreq: page.changefreq,
      priority: page.priority,
    });
  }

  // 3. Published tutorial pages
  for (const tutorial of publishedTutorials) {
    addEntry({
      loc: normalizeCanonicalUrl(`/tutorials/${tutorial.slug}`),
      lastmod: isValidIsoDate(tutorial.updatedDate)
        ? tutorial.updatedDate
        : SITE_CONFIG.siteLastModified,
      changefreq: 'monthly',
      priority: '0.85',
    });
  }

  // 4. Published category pages (exclude empty categories that have 0 published tutorials)
  for (const category of TUTORIAL_CATEGORIES) {
    const categoryPublishedTutorials = publishedTutorials.filter(
      (t) =>
        t.categorySlug === category.slug ||
        (t.additionalCategorySlugs?.includes(category.slug) ?? false)
    );

    if (categoryPublishedTutorials.length === 0) {
      continue;
    }

    const categoryLastmod = maxDate([
      category.updatedDate,
      ...categoryPublishedTutorials.map((t) => t.updatedDate),
    ]);

    addEntry({
      loc: normalizeCanonicalUrl(`/category/${category.slug}`),
      lastmod: categoryLastmod,
      changefreq: 'weekly',
      priority: '0.75',
    });
  }

  return entries;
}

export function renderSitemapXml(entries: SitemapEntry[]): string {
  const urlNodes = entries
    .map(
      (entry) =>
        `  <url>\n` +
        `    <loc>${escapeXml(entry.loc)}</loc>\n` +
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>`
    )
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urlNodes}\n` +
    `</urlset>\n`
  );
}

export function renderRobotsTxt(): string {
  return [
    '# robots.txt for RajSocialBox.info',
    '# Allow crawling of all public pages and required assets (CSS, JS, images)',
    'User-agent: *',
    'Allow: /',
    'Disallow: /private/',
    'Disallow: /internal/',
    'Disallow: /search?',
    '',
    `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const entries = buildSitemapEntries();
  const sitemapXml = renderSitemapXml(entries);
  const robotsTxt = renderRobotsTxt();

  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');

  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
  fs.writeFileSync(robotsPath, robotsTxt, 'utf8');

  const publishedCount = TUTORIAL_ARTICLES.filter(isPublishableTutorial).length;
  const draftCount = TUTORIAL_ARTICLES.length - publishedCount;

  console.log(
    `[SEO Generator] Wrote public/sitemap.xml (${entries.length} public URLs; ${publishedCount} published tutorials included, ${draftCount} drafts excluded) and public/robots.txt`
  );
}

main();
