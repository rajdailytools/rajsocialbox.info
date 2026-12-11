import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
} from '../components/ads/AdsterraUnits';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCard } from '../components/CategoryCard';
import { SeoHead } from '../components/SeoHead';
import { TUTORIAL_CATEGORIES, type PlatformFilter } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';

const PLATFORMS: PlatformFilter[] = ['All', 'Instagram', 'Facebook', 'YouTube', 'Multi-Platform'];

export function CategoriesPage() {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState<PlatformFilter>('All');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TUTORIAL_CATEGORIES.filter((cat) => {
      if (platform !== 'All' && cat.platform !== platform) return false;
      if (!q) return true;
      return [cat.name, cat.shortName, cat.description, cat.learningFocus, cat.platform]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, platform]);

  const breadcrumbJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.url}/categories` },
      ],
    }),
    []
  );

  return (
    <>
      <SeoHead
        title="Tutorial Categories – RajSocialBox.info"
        description="Browse all 15 expandable social media learning categories on RajSocialBox.info covering Instagram, Facebook, YouTube, captions, hashtags, bios, and analytics education."
        canonicalPath="/categories"
        jsonLd={breadcrumbJsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Tutorial Categories' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#06B6D4] dark:text-[#22D3EE] mb-2">
            15 EXPANDABLE TOPIC HUBS
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
            Tutorial Categories
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
            Every category below is structured to scale cleanly as new social media tool tutorials
            and educational guides are authored and published on RajSocialBox.info.
          </p>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#EC4899] pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter categories by topic..."
              aria-label="Filter categories by topic"
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/60 text-sm text-[#1E1038] dark:text-white focus:border-[#6D28D9] dark:focus:border-[#EC4899] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  platform === p
                    ? 'bg-[#6D28D9] text-white'
                    : 'bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/50 text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile 320x50 Banner (renders only on < 768px) */}
        <AdsterraMobileBanner320x50 />

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="mt-8 rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/50 p-10 text-center">
            <p className="text-base font-semibold text-[#1E1038] dark:text-white">
              No categories matched "{query}".
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPlatform('All');
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold cursor-pointer"
            >
              Show All 15 Categories
            </button>
          </div>
        )}

        {/* Native Banner below category directory */}
        <AdsterraNativeBanner />
      </div>
    </>
  );
}
