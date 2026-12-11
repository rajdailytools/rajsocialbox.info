import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
} from '../components/ads/AdsterraUnits';
import { CategoryCard } from '../components/CategoryCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { TutorialCard } from '../components/TutorialCard';
import { TUTORIAL_CATEGORIES, type PlatformFilter } from '../content/categories';
import { HOME_FAQS } from '../content/faqs';
import { SITE_CONFIG } from '../content/siteConfig';
import {
  TUTORIAL_ARTICLES,
  getPublishedTutorials,
  isPublishableTutorial,
} from '../content/tutorials';

interface HomePageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

const PLATFORM_TABS: PlatformFilter[] = [
  'All',
  'Instagram',
  'Facebook',
  'YouTube',
  'Multi-Platform',
];

export function HomePage({ isBookmarked, onToggleBookmark }: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [popularPlatform, setPopularPlatform] = useState<PlatformFilter>('All');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const navigate = useNavigate();

  const publishedTutorials = useMemo(() => getPublishedTutorials(), []);

  // Prioritize published tutorials once live; transparently display the 4 scheduled draft entries until published
  const orderedTutorials = useMemo(() => {
    const sorted = [...TUTORIAL_ARTICLES].sort((a, b) => {
      const aPub = isPublishableTutorial(a) ? 1 : 0;
      const bPub = isPublishableTutorial(b) ? 1 : 0;
      if (aPub !== bPub) return bPub - aPub;
      return b.updatedDate.localeCompare(a.updatedDate);
    });
    return sorted;
  }, []);

  const featuredTutorials = useMemo(
    () => orderedTutorials.filter((t) => t.featured),
    [orderedTutorials]
  );

  const popularTutorials = useMemo(() => {
    const base = orderedTutorials.filter((t) => t.popular);
    if (popularPlatform === 'All') return base;
    return base.filter((t) => t.platform === popularPlatform);
  }, [orderedTutorials, popularPlatform]);

  const beginnerTutorials = useMemo(
    () => orderedTutorials.filter((t) => t.beginnerFriendly),
    [orderedTutorials]
  );

  const visibleCategories = showAllCategories
    ? TUTORIAL_CATEGORIES
    : TUTORIAL_CATEGORIES.slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    navigate(trimmed ? `/tutorials?q=${encodeURIComponent(trimmed)}` : '/tutorials');
  };

  const homeJsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.url}/`,
        description: SITE_CONFIG.heroDescription,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.parentBrand,
          founder: {
            '@type': 'Person',
            name: SITE_CONFIG.founder,
          },
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.url}/tutorials?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title="RajSocialBox.info – Learn Social Media Tools Step by Step"
        description="Learn how to use social media tools with practical tutorials, easy instructions, and helpful content creation guides on RajSocialBox.info."
        canonicalPath="/"
        ogType="website"
        jsonLd={homeJsonLd}
      />

      {/* 1. HERO SECTION — Exact RajSocialBox.online Master Visual Structure */}
      <section className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-r from-[#6D28D9]/10 via-[#EC4899]/10 to-[#06B6D4]/10 blur-3xl dark:from-[#6D28D9]/20 dark:via-[#EC4899]/15 dark:to-[#06B6D4]/15"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left / Center Copy, Search & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-xs font-extrabold tracking-[0.16em] uppercase text-[#EC4899] mb-4">
                SOCIAL MEDIA TOOL TUTORIALS &amp; LEARNING HUB
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-[#1E1038] dark:text-white">
                {SITE_CONFIG.heroHeadlinePrefix}{' '}
                <span className="rsb-gradient-text block sm:inline">
                  {SITE_CONFIG.heroHeadlineAccent}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-purple-100/80 max-w-2xl mx-auto lg:mx-0">
                {SITE_CONFIG.heroDescription}
              </p>

              {/* Pill-style Hero Search Bar matching Screenshot 3 */}
              <form
                onSubmit={handleHeroSearch}
                role="search"
                aria-label="Search social media tutorials"
                className="mt-8 max-w-xl mx-auto lg:mx-0 flex items-center gap-2 rounded-full bg-white dark:bg-[#1F143A] border border-purple-200/90 dark:border-purple-800/70 p-2 pl-5 rsb-card-shadow focus-within:border-[#6D28D9] dark:focus-within:border-[#EC4899] transition-colors"
              >
                <Search size={20} className="text-[#EC4899] shrink-0" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search tutorials by tool, platform, or topic..."
                  aria-label="Search tutorials by tool, platform, or topic"
                  className="w-full bg-transparent text-sm sm:text-base text-[#1E1038] dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-300/60 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {/* Primary & Secondary CTAs matching Screenshot 3 */}
              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 max-w-xl mx-auto lg:mx-0">
                <Link
                  to="/tutorials"
                  className="rsb-gradient-btn text-white font-semibold text-base px-7 py-3.5 rounded-2xl inline-flex items-center justify-center gap-2 shadow-md shadow-[#6D28D9]/20 transition-transform duration-150 active:scale-[0.99] whitespace-nowrap"
                >
                  <span>Explore Tutorials</span>
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/categories"
                  className="bg-white dark:bg-[#1F143A] text-[#1E1038] dark:text-white font-semibold text-base px-7 py-3.5 rounded-2xl border border-purple-200/90 dark:border-purple-800/70 hover:border-[#6D28D9] dark:hover:border-[#EC4899] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Browse Topics</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Showcase Card matching Screenshot 1 */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-4 sm:p-5 rsb-card-shadow">
                <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#FAF5FF] dark:bg-purple-950/60">
                  <SafeImage
                    src={SITE_CONFIG.assets.heroWorkspace}
                    alt="Modern social media content creation desk workspace with laptop, smartphone tripod, notebook, and studio lighting"
                    fallbackTitle="Social Media Learning Workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-5 px-1 pb-1">
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
                    Clear, verified walkthroughs for captions, hashtags, video titles, content
                    calendars, and engagement education — crafted to pair with{' '}
                    <span className="font-semibold text-[#1E1038] dark:text-white">
                      RajSocialBox.online
                    </span>
                    .
                  </p>
                  <p className="mt-4 font-mono text-xs sm:text-[13px] text-[#6D28D9] dark:text-[#22D3EE] tabular-nums">
                    rajsocialbox.info · {TUTORIAL_CATEGORIES.length} learning categories
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile 320x50 Banner below Hero (renders only on < 768px) */}
      <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
        <AdsterraMobileBanner320x50 />
      </div>

      {/* 2. FEATURED TUTORIALS */}
      <section className="py-12 sm:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#6D28D9] dark:text-purple-300 mb-2">
                CREATOR ESSENTIALS
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                Featured Tutorials
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-100/75 max-w-2xl">
                {publishedTutorials.length > 0
                  ? 'Handpicked step-by-step tool walkthroughs published on RajSocialBox.info.'
                  : 'Our four inaugural tutorial entries are currently in draft preparation by Raj Singh Sengar. Each guide will be published once verified screenshots and real instructions are added.'}
              </p>
            </div>

            <Link
              to="/tutorials"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899] whitespace-nowrap shrink-0"
            >
              <span>View all tutorials</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredTutorials.map((tutorial) => (
              <TutorialCard
                key={tutorial.id}
                tutorial={tutorial}
                bookmarked={isBookmarked(tutorial.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>

          {/* 300x250 Banner below first major content section */}
          <div className="mt-10">
            <AdsterraBanner300x250 />
          </div>
        </div>
      </section>

      {/* 3. POPULAR SOCIAL MEDIA TOOL GUIDES (Interactive Platform Filter) */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-2">
                PLATFORM WALKTHROUGHS
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                Popular Social Media Tool Guides
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter popular guides by platform"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/50"
            >
              {PLATFORM_TABS.map((platform) => {
                const active = popularPlatform === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPopularPlatform(platform)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#6D28D9] text-white shadow-sm'
                        : 'text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-white'
                    }`}
                  >
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          {popularTutorials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {popularTutorials.map((tutorial) => (
                <TutorialCard
                  key={tutorial.id}
                  tutorial={tutorial}
                  bookmarked={isBookmarked(tutorial.slug)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/50 p-8 text-center">
              <p className="text-base font-semibold text-[#1E1038] dark:text-white">
                No {popularPlatform} tutorials have been scheduled yet.
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-purple-100/75 max-w-lg mx-auto">
                Our {popularPlatform} topic category is ready for upcoming guides. Explore the
                category hub or switch to All platforms to view our initial draft entries.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setPopularPlatform('All')}
                  className="px-5 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold hover:bg-[#5B21B6] transition-colors cursor-pointer"
                >
                  Show All Platforms
                </button>
                <Link
                  to="/category/facebook-tools-tutorials"
                  className="px-5 py-2.5 rounded-xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#6D28D9] dark:text-purple-200 hover:border-[#6D28D9]"
                >
                  Visit Facebook Guides Hub
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. TUTORIAL CATEGORIES (Expandable 15-Category Architecture) */}
      <section className="py-12 sm:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#06B6D4] dark:text-[#22D3EE] mb-2">
                EXPANDABLE CURRICULUM
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                Tutorial Categories
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-100/75 max-w-2xl">
                Organized into 15 scalable topic areas across Instagram, Facebook, YouTube,
                captions, hashtags, images, video, and analytics education.
              </p>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899] whitespace-nowrap shrink-0"
            >
              <span>All 15 categories</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-200 dark:border-purple-800/70 text-sm font-semibold text-[#6D28D9] dark:text-purple-200 hover:border-[#6D28D9] dark:hover:border-[#EC4899] rsb-card-shadow transition-colors cursor-pointer"
            >
              <Layers size={16} />
              <span>
                {showAllCategories
                  ? 'Show Fewer Categories'
                  : `Show All ${TUTORIAL_CATEGORIES.length} Categories`}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Native Banner naturally between content sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraNativeBanner />
      </div>

      {/* 5. LATEST TUTORIALS */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#6D28D9] dark:text-purple-300 mb-2">
                PUBLISHING QUEUE
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                Latest Tutorials
              </h2>
            </div>

            <Link
              to="/tutorials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899] whitespace-nowrap"
            >
              <span>Open Tutorial Directory</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 divide-y divide-purple-100 dark:divide-purple-800/50 rsb-card-shadow overflow-hidden">
            {orderedTutorials.map((tutorial) => {
              const published = isPublishableTutorial(tutorial);
              return (
                <div
                  key={tutorial.id}
                  className="p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF5FF]/60 dark:hover:bg-purple-900/20 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold">
                      <span className="text-[#6D28D9] dark:text-purple-300 uppercase tracking-wider">
                        {tutorial.platform}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-purple-700">·</span>
                      <span className={published ? 'text-[#06B6D4]' : 'text-slate-500 dark:text-purple-200/70'}>
                        {published ? 'Published' : 'Draft Entry'}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-purple-700">·</span>
                      <time dateTime={tutorial.updatedDate} className="text-slate-500 dark:text-purple-200/70 tabular-nums">
                        Updated {tutorial.updatedDate}
                      </time>
                    </div>
                    <h3 className="mt-1.5 text-base sm:text-lg font-bold text-[#1E1038] dark:text-white">
                      <Link
                        to={`/tutorials/${tutorial.slug}`}
                        className="hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                      >
                        {tutorial.title}
                      </Link>
                    </h3>
                  </div>

                  <Link
                    to={`/tutorials/${tutorial.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899] whitespace-nowrap shrink-0"
                  >
                    <span>{published ? 'Read Guide' : 'View Draft Status'}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BEGINNER-FRIENDLY GUIDES */}
      <section className="py-12 sm:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-2">
                START HERE
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                Beginner-Friendly Guides
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-100/75 max-w-2xl">
                Plain-language tutorials designed for first-time creators learning how each input
                field, output option, and workflow step fits together.
              </p>
            </div>

            <Link
              to="/category/beginner-social-media-guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899] whitespace-nowrap"
            >
              <span>Beginner Guides Category</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {beginnerTutorials.map((tutorial) => (
              <TutorialCard
                key={tutorial.id}
                tutorial={tutorial}
                bookmarked={isBookmarked(tutorial.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTENT CREATION LEARNING RESOURCES */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-10 rsb-card-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#06B6D4] dark:text-[#22D3EE]">
                  CONTENT CREATION LEARNING RESOURCES
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
                  Built for Clear, Accurate Social Media Education
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
                  Every tutorial template on RajSocialBox.info is structured around practical
                  understanding: what a tool does, when to use it, how each input field works, and
                  how to review the output before posting on your own channels.
                </p>

                <ul className="space-y-3 text-sm sm:text-base text-[#2E1A47] dark:text-purple-100/90">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 size={19} className="text-[#6D28D9] dark:text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>Author-verified walkthroughs written personally by Raj Singh Sengar.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Compass size={19} className="text-[#EC4899] shrink-0 mt-0.5" />
                    <span>Honest tool boundaries with zero fabricated analytics or false account-access claims.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <BookOpen size={19} className="text-[#06B6D4] shrink-0 mt-0.5" />
                    <span>Direct companion links to practice what you learn on RajSocialBox.online.</span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    to="/category/content-creation-guides"
                    className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-2xl inline-flex items-center gap-2"
                  >
                    <span>Explore Content Creation</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/about"
                    className="px-5 py-3 rounded-2xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9]"
                  >
                    Editorial Standards
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-2xl aspect-[4/3] sm:col-span-2 bg-[#FAF5FF] dark:bg-purple-950/60">
                  <SafeImage
                    src={SITE_CONFIG.assets.learningStudio}
                    alt="Overhead view of a content creator planning desk with notebook, keyboard, smartphone, and studio lighting"
                    fallbackTitle="Content Planning Resources"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#FAF5FF] dark:bg-purple-950/60">
                  <SafeImage
                    src={SITE_CONFIG.assets.videoProduction}
                    alt="Creator workspace arranged for photo and video production with smartphone tripod, key light, and camera"
                    fallbackTitle="Visual & Video Guides"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-[#FAF5FF] dark:bg-purple-950/50 border border-purple-100 dark:border-purple-800/60 p-5 flex flex-col justify-between">
                  <ShieldCheck size={24} className="text-[#6D28D9] dark:text-[#22D3EE]" />
                  <div className="mt-4">
                    <p className="text-sm font-bold text-[#1E1038] dark:text-white">
                      15 Structured Topics
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-purple-100/75">
                      Ready to grow steadily as real tutorials, screenshots, and examples are added.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-12 sm:py-16 border-t border-purple-100/80 dark:border-purple-900/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#6D28D9] dark:text-purple-300 mb-2">
              HELPFUL ANSWERS
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 9. RELATED RAJTOOLBOX NETWORK WEBSITES */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-2">
              RAJTOOLBOX NETWORK
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1038] dark:text-white">
              Related RajToolBox Network Websites
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-purple-100/75 max-w-2xl">
              Learn the workflow step by step on RajSocialBox.info, then open the companion tools
              directly on RajSocialBox.online.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SITE_CONFIG.relatedSites.map((site) => (
              <div
                key={site.url}
                className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#06B6D4] dark:text-[#22D3EE]">
                    {site.role}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    {site.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
                    {site.description}
                  </p>
                  <p className="mt-4 font-mono text-xs text-slate-500 dark:text-purple-300/80">
                    {site.url}
                  </p>
                </div>

                <div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-2xl inline-flex items-center gap-2 shadow-sm whitespace-nowrap"
                  >
                    <span>Visit RajSocialBox.online</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
