import { Bookmark, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
  AdsterraSidebarBanner160x300,
} from '../components/ads/AdsterraUnits';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { TutorialCard } from '../components/TutorialCard';
import { TUTORIAL_CATEGORIES, type PlatformFilter } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { TUTORIAL_ARTICLES, isPublishableTutorial } from '../content/tutorials';

interface TutorialsPageProps {
  bookmarkedSlugs: string[];
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

type StatusView = 'all' | 'published' | 'draft' | 'saved';

const PLATFORMS: PlatformFilter[] = ['All', 'Instagram', 'Facebook', 'YouTube', 'Multi-Platform'];
const PAGE_SIZE = 6;

export function TutorialsPage({
  bookmarkedSlugs,
  isBookmarked,
  onToggleBookmark,
}: TutorialsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialPlatform = (searchParams.get('platform') as PlatformFilter) || 'All';
  const initialCategory = searchParams.get('category') ?? 'all';

  const [query, setQuery] = useState(initialQuery);
  const [platform, setPlatform] = useState<PlatformFilter>(
    PLATFORMS.includes(initialPlatform) ? initialPlatform : 'All'
  );
  const [categorySlug, setCategorySlug] = useState(initialCategory);
  const [statusView, setStatusView] = useState<StatusView>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const qParam = searchParams.get('q') ?? '';
    setQuery(qParam);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return TUTORIAL_ARTICLES.filter((tutorial) => {
      if (platform !== 'All' && tutorial.platform !== platform) return false;

      if (categorySlug !== 'all') {
        const inCategory =
          tutorial.categorySlug === categorySlug ||
          (tutorial.additionalCategorySlugs?.includes(categorySlug) ?? false);
        if (!inCategory) return false;
      }

      const published = isPublishableTutorial(tutorial);
      if (statusView === 'published' && !published) return false;
      if (statusView === 'draft' && published) return false;
      if (statusView === 'saved' && !bookmarkedSlugs.includes(tutorial.slug)) return false;

      if (!q) return true;
      const haystack = [
        tutorial.title,
        tutorial.toolName,
        tutorial.platform,
        tutorial.shortDescription,
        tutorial.categorySlug.replace(/-/g, ' '),
        ...(tutorial.additionalCategorySlugs ?? []).map((s) => s.replace(/-/g, ' ')),
        ...tutorial.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, platform, categorySlug, statusView, bookmarkedSlugs]);

  const displayed = filtered.slice(0, visibleCount);
  const hasQueryParam = Boolean(searchParams.get('q'));

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set('q', val);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setPlatform('All');
    setCategorySlug('all');
    setStatusView('all');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  const breadcrumbJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'All Tutorials', item: `${SITE_CONFIG.url}/tutorials` },
      ],
    }),
    []
  );

  return (
    <>
      <SeoHead
        title="All Social Media Tool Tutorials – RajSocialBox.info"
        description="Search and filter social media tool tutorials by tool name, platform, topic, or keyword on RajSocialBox.info."
        canonicalPath="/tutorials"
        noindex={hasQueryParam}
        jsonLd={breadcrumbJsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tutorials' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-2">
            TUTORIAL DIRECTORY
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
            All Social Media Tool Tutorials
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
            Search by tool name, platform, topic, or keyword. Our initial four tutorial entries are
            staged as drafts awaiting author-verified instructions and screenshots from Raj Singh
            Sengar.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-5 sm:p-6 rsb-card-shadow space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="lg:col-span-6 relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#EC4899] pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search by tool name, platform, topic, or keyword..."
                aria-label="Search tutorials"
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 text-sm sm:text-base text-[#1E1038] dark:text-white placeholder:text-slate-400 focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#1E1038] dark:hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="lg:col-span-4 relative">
              <SlidersHorizontal
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6D28D9] dark:text-purple-300 pointer-events-none"
              />
              <select
                aria-label="Filter by category"
                value={categorySlug}
                onChange={(e) => {
                  setCategorySlug(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/60 text-sm sm:text-base text-[#1E1038] dark:text-white focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none cursor-pointer"
              >
                <option value="all">All 15 Categories</option>
                {TUTORIAL_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Filters */}
            <div className="lg:col-span-2 flex items-center">
              <button
                type="button"
                onClick={resetFilters}
                className="w-full py-3 px-4 rounded-2xl border border-purple-200 dark:border-purple-800/70 text-sm font-semibold text-slate-600 dark:text-purple-100 hover:border-[#6D28D9] hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Platform & Status Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-purple-100 dark:border-purple-800/50">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Platform filter">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPlatform(p);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    platform === p
                      ? 'bg-[#6D28D9] text-white'
                      : 'bg-[#FAF5FF] dark:bg-[#160D2B] text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Status filter">
              {(
                [
                  { id: 'all', label: 'All Entries' },
                  { id: 'published', label: 'Published' },
                  { id: 'draft', label: 'Drafts' },
                  { id: 'saved', label: `Saved (${bookmarkedSlugs.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setStatusView(tab.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    statusView === tab.id
                      ? 'bg-[#EC4899] text-white'
                      : 'text-slate-600 dark:text-purple-200/75 hover:bg-[#FAF5FF] dark:hover:bg-[#160D2B]'
                  }`}
                >
                  {tab.id === 'saved' && <Bookmark size={13} />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile 320x50 Banner below search/filter bar (renders only on < 768px) */}
        <AdsterraMobileBanner320x50 />

        {/* Results Meta */}
        <div className="mt-8 mb-5 flex items-center justify-between text-sm text-slate-500 dark:text-purple-200/70">
          <p className="tabular-nums">
            Showing <strong className="text-[#1E1038] dark:text-white">{displayed.length}</strong> of{' '}
            <strong className="text-[#1E1038] dark:text-white">{filtered.length}</strong> tutorial{' '}
            {filtered.length === 1 ? 'entry' : 'entries'}
          </p>
          <Link to="/categories" className="font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899]">
            Browse Categories
          </Link>
        </div>

        {/* Results Grid + Desktop Sidebar Advertising Area */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-8">
          <div className="flex-1 min-w-0">
            {displayed.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {displayed.map((tutorial) => (
                    <TutorialCard
                      key={tutorial.id}
                      tutorial={tutorial}
                      bookmarked={isBookmarked(tutorial.slug)}
                      onToggleBookmark={onToggleBookmark}
                    />
                  ))}
                </div>

                {visibleCount < filtered.length && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="rsb-gradient-btn text-white font-semibold px-7 py-3 rounded-2xl shadow-sm cursor-pointer"
                    >
                      Load More Tutorials
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/50 p-10 text-center">
                <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
                  No matching tutorial entries found
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-100/75 max-w-lg mx-auto">
                  {statusView === 'published'
                    ? 'Published tutorials will appear here as soon as Raj Singh Sengar finalizes and publishes each walkthrough. Switch to All Entries to view the 4 scheduled draft guides.'
                    : statusView === 'saved'
                    ? 'You have not bookmarked any tutorials yet. Click the bookmark icon on any tutorial card to save it locally.'
                    : 'Try adjusting your search keywords, platform filter, or category selection.'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 px-6 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold hover:bg-[#5B21B6] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {/* 300x250 Banner below tutorial listing */}
            <AdsterraBanner300x250 />
          </div>

          {/* Desktop-only 160x300 Sidebar (>= 1024px) */}
          <div className="hidden lg:block lg:w-[200px] shrink-0 lg:sticky lg:top-24">
            <AdsterraSidebarBanner160x300 />
          </div>
        </div>

        {/* Native Banner below directory listing */}
        <AdsterraNativeBanner />
      </div>
    </>
  );
}
