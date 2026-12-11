import { ArrowRight, ExternalLink } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
} from '../components/ads/AdsterraUnits';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCard } from '../components/CategoryCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { SeoHead } from '../components/SeoHead';
import { TutorialCard } from '../components/TutorialCard';
import { TUTORIAL_CATEGORIES, getCategoryBySlug } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { getTutorialsByCategory } from '../content/tutorials';
import { NotFoundPage } from './NotFoundPage';

interface CategoryDetailPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

export function CategoryDetailPage({
  isBookmarked,
  onToggleBookmark,
}: CategoryDetailPageProps) {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);

  const publishedTutorials = useMemo(
    () => (category ? getTutorialsByCategory(category.slug, { includeDrafts: false }) : []),
    [category]
  );

  const allCategoryTutorials = useMemo(
    () => (category ? getTutorialsByCategory(category.slug, { includeDrafts: true }) : []),
    [category]
  );

  const draftTutorials = useMemo(
    () => allCategoryTutorials.filter((t) => !publishedTutorials.some((p) => p.id === t.id)),
    [allCategoryTutorials, publishedTutorials]
  );

  const relatedCategories = useMemo(() => {
    if (!category) return [];
    return TUTORIAL_CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 3);
  }, [category]);

  if (!category) {
    return <NotFoundPage />;
  }

  // Only allow search engine indexing once this category contains at least 1 published tutorial
  // (matches sitemap.xml automatic inclusion/exclusion rule for empty categories).
  const isEmptyForIndexing = publishedTutorials.length === 0;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.url}/categories` },
      {
        '@type': 'ListItem',
        position: 3,
        name: category.name,
        item: `${SITE_CONFIG.url}/category/${category.slug}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={`${category.name} – RajSocialBox.info`}
        description={category.description}
        canonicalPath={`/category/${category.slug}`}
        noindex={isEmptyForIndexing}
        jsonLd={breadcrumbJsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Categories', to: '/categories' },
            { label: category.name },
          ]}
        />

        {/* Category Header Card */}
        <section className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-10 rsb-card-shadow">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF5FF] dark:bg-purple-950/75 text-[#6D28D9] dark:text-purple-300 inline-flex items-center justify-center shrink-0">
                  <CategoryIcon name={category.icon} size={24} />
                </div>
                <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899]">
                  {category.platform} · Category Hub
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                {category.name}
              </h1>

              <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-purple-100/80">
                {category.description}
              </p>

              <p className="mt-4 text-sm text-slate-500 dark:text-purple-200/75">
                <strong className="font-semibold text-[#1E1038] dark:text-white">
                  Learning focus:{' '}
                </strong>
                {category.learningFocus}
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-3">
              <Link
                to="/tutorials"
                className="rsb-gradient-btn text-white text-sm font-semibold px-5 py-3 rounded-2xl inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>All Tutorials</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href="https://rajsocialbox.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-2xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#6D28D9] dark:text-purple-200 hover:border-[#6D28D9] inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <span>RajSocialBox.online</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Mobile 320x50 Banner below category header (renders only on < 768px) */}
        <AdsterraMobileBanner320x50 />

        {/* Published Tutorials in Category */}
        {publishedTutorials.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white mb-6">
              Published Tutorials ({publishedTutorials.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {publishedTutorials.map((tutorial) => (
                <TutorialCard
                  key={tutorial.id}
                  tutorial={tutorial}
                  bookmarked={isBookmarked(tutorial.slug)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* Scheduled Drafts in Category */}
        {draftTutorials.length > 0 && (
          <section className="mt-12">
            <div className="mb-6">
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#6D28D9] dark:text-purple-300 mb-1.5">
                IN PREPARATION
              </p>
              <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                Scheduled Draft Tutorials ({draftTutorials.length})
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-purple-100/75">
                These draft entries are reserved for upcoming walkthroughs written by Raj Singh
                Sengar and are excluded from search indexing until published.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {draftTutorials.map((tutorial) => (
                <TutorialCard
                  key={tutorial.id}
                  tutorial={tutorial}
                  bookmarked={isBookmarked(tutorial.slug)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* Empty Category Honest Notice (when 0 published & 0 drafts assigned yet) */}
        {publishedTutorials.length === 0 && draftTutorials.length === 0 && (
          <section className="mt-10 rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/50 p-8 sm:p-10">
            <h2 className="text-xl font-bold text-[#1E1038] dark:text-white">
              Tutorials Coming to {category.name}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80 max-w-2xl">
              No tutorials have been published in this category yet. RajSocialBox.info only
              publishes genuine, author-verified step-by-step guides — never placeholder articles.
              Once a tutorial is published here, this category page is automatically included in our
              XML sitemap.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/tutorials"
                className="px-5 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold hover:bg-[#5B21B6] transition-colors"
              >
                View Scheduled Tutorials
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9]"
              >
                Suggest a Topic
              </Link>
            </div>
          </section>
        )}

        {/* 300x250 Banner below category content */}
        <AdsterraBanner300x250 />

        {/* Native Banner between category listings and Explore More Categories */}
        <AdsterraNativeBanner />

        {/* Related Categories */}
        <section className="mt-14 pt-10 border-t border-purple-100 dark:border-purple-900/50">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1038] dark:text-white">
              Explore More Categories
            </h2>
            <Link
              to="/categories"
              className="text-sm font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899]"
            >
              View All 15
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedCategories.map((rel) => (
              <CategoryCard key={rel.id} category={rel} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
