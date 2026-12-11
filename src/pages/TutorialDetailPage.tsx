import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  FileEdit,
  Lightbulb,
  ListChecks,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
  AdsterraSidebarBanner160x300,
} from '../components/ads/AdsterraUnits';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';
import { TutorialCard } from '../components/TutorialCard';
import { getCategoryBySlug } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import {
  getRelatedTutorials,
  getTutorialBySlug,
  isPublishableTutorial,
} from '../content/tutorials';
import { NotFoundPage } from './NotFoundPage';

interface TutorialDetailPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

export function TutorialDetailPage({
  isBookmarked,
  onToggleBookmark,
}: TutorialDetailPageProps) {
  const { slug = '' } = useParams();
  const tutorial = getTutorialBySlug(slug);

  const category = useMemo(
    () => (tutorial ? getCategoryBySlug(tutorial.categorySlug) : undefined),
    [tutorial]
  );

  const relatedTutorials = useMemo(
    () => (tutorial ? getRelatedTutorials(tutorial) : []),
    [tutorial]
  );

  if (!tutorial) {
    return <NotFoundPage />;
  }

  const published = isPublishableTutorial(tutorial);
  const saved = isBookmarked(tutorial.slug);

  // Dynamically build table of contents strictly from sections that contain real content
  const tocItems: Array<{ id: string; label: string }> = [];
  if (published) {
    if (tutorial.introduction) tocItems.push({ id: 'introduction', label: 'Introduction' });
    if (tutorial.whatIsThisTool) tocItems.push({ id: 'what-is-this-tool', label: 'What Is This Tool?' });
    if (tutorial.purposeOfTool?.length) tocItems.push({ id: 'purpose', label: 'Purpose of the Tool' });
    if (tutorial.whenShouldYouUseIt?.length) tocItems.push({ id: 'when-to-use', label: 'When Should You Use It?' });
    if (tutorial.requirementsBeforeStarting?.length)
      tocItems.push({ id: 'requirements', label: 'Requirements Before Starting' });
    if (tutorial.stepByStepInstructions?.length)
      tocItems.push({ id: 'step-by-step', label: 'Step-by-Step Instructions' });
    if (tutorial.inputFieldExplanations?.length)
      tocItems.push({ id: 'input-fields', label: 'Input Field Explanation' });
    if (tutorial.examples?.length) tocItems.push({ id: 'examples', label: 'Examples' });
    if (tutorial.tables?.length) tocItems.push({ id: 'reference-tables', label: 'Reference Tables' });
    if (tutorial.understandingTheResult?.length)
      tocItems.push({ id: 'understanding-result', label: 'Understanding the Result' });
    if (tutorial.commonMistakes?.length) tocItems.push({ id: 'common-mistakes', label: 'Common Mistakes' });
    if (tutorial.tipsForBetterResults?.length)
      tocItems.push({ id: 'tips', label: 'Tips for Better Results' });
    if (tutorial.faqs?.length) tocItems.push({ id: 'faqs', label: 'Frequently Asked Questions' });
  }

  const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'All Tutorials', to: '/tutorials' },
    ...(category ? [{ label: category.name, to: `/category/${category.slug}` }] : []),
    { label: tutorial.title },
  ];

  // Only emit Article structured data when actually published (never emit misleading schema for drafts)
  const jsonLd = published
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: tutorial.title,
          description: tutorial.metaDescription,
          author: {
            '@type': 'Person',
            name: tutorial.author,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.parentBrand,
          },
          datePublished: tutorial.publishedDate ?? tutorial.updatedDate,
          dateModified: tutorial.updatedDate,
          mainEntityOfPage: `${SITE_CONFIG.url}/tutorials/${tutorial.slug}`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'All Tutorials',
              item: `${SITE_CONFIG.url}/tutorials`,
            },
            ...(category
              ? [
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: category.name,
                    item: `${SITE_CONFIG.url}/category/${category.slug}`,
                  },
                  {
                    '@type': 'ListItem',
                    position: 4,
                    name: tutorial.title,
                    item: `${SITE_CONFIG.url}/tutorials/${tutorial.slug}`,
                  },
                ]
              : [
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: tutorial.title,
                    item: `${SITE_CONFIG.url}/tutorials/${tutorial.slug}`,
                  },
                ]),
          ],
        },
      ]
    : undefined;

  return (
    <>
      <SeoHead
        title={tutorial.seoTitle}
        description={tutorial.metaDescription}
        canonicalPath={`/tutorials/${tutorial.slug}`}
        ogType={published ? 'article' : 'website'}
        noindex={!published}
        nofollow={!published}
        jsonLd={jsonLd}
      />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Article Header */}
        <header className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-10 rsb-card-shadow">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold tracking-[0.1em] uppercase">
              <span className="text-[#EC4899]">{tutorial.platform}</span>
              {category && (
                <>
                  <span aria-hidden="true" className="text-slate-300 dark:text-purple-700">
                    /
                  </span>
                  <Link
                    to={`/category/${category.slug}`}
                    className="text-[#6D28D9] dark:text-purple-300 hover:underline"
                  >
                    {category.name}
                  </Link>
                </>
              )}
              <span aria-hidden="true" className="text-slate-300 dark:text-purple-700">
                ·
              </span>
              <span className={published ? 'text-[#06B6D4]' : 'text-slate-500 dark:text-purple-200/75'}>
                {published ? 'Published Guide' : 'Draft Entry (Not Indexed)'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(tutorial.slug)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                saved
                  ? 'border-[#EC4899]/50 bg-[#EC4899]/10 text-[#EC4899]'
                  : 'border-purple-200 dark:border-purple-800 text-slate-600 dark:text-purple-200 hover:border-[#6D28D9]'
              }`}
            >
              <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Saved' : 'Bookmark'}</span>
            </button>
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-tight text-[#1E1038] dark:text-white">
            {tutorial.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-purple-100/80 max-w-3xl">
            {tutorial.shortDescription}
          </p>

          <div className="mt-6 pt-5 border-t border-purple-100 dark:border-purple-800/50 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-purple-200/75">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                Author: <strong className="text-[#1E1038] dark:text-white">{tutorial.author}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>Tool Covered: {tutorial.toolName}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={tutorial.updatedDate} className="tabular-nums">
                Updated {tutorial.updatedDate}
              </time>
            </div>

            {published && tutorial.actualToolUrl && (
              <a
                href={tutorial.actualToolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rsb-gradient-btn text-white text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>{tutorial.actualToolButtonLabel ?? `Open ${tutorial.toolName}`}</span>
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </header>

        {/* Mobile 320x50 Banner below article header (renders only on < 768px) */}
        <AdsterraMobileBanner320x50 />

        {/* DRAFT STATE — Honest Preparation Notice with Zero Fabricated Steps */}
        {!published ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <section className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-10 rsb-card-shadow">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-12 h-12 rounded-2xl bg-[#FAF5FF] dark:bg-purple-950/80 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center shrink-0">
                <FileEdit size={22} />
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#6D28D9] dark:text-purple-300">
                  DRAFT STATUS · AWAITING AUTHOR CONTENT
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#1E1038] dark:text-white">
                  This Tutorial Is Currently in Preparation
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80">
                  RajSocialBox.info does not publish placeholder walkthroughs, guessed input fields,
                  or fabricated examples. This draft entry is reserved for{' '}
                  <strong className="text-[#1E1038] dark:text-white">{tutorial.author}</strong> to
                  supply verified instructions, authentic screenshots, practical examples, and the
                  official companion tool link.
                </p>

                <div className="mt-6 pt-5 border-t border-purple-100 dark:border-purple-800/50 space-y-2 text-sm text-slate-600 dark:text-purple-100/80">
                  <p className="font-semibold text-[#1E1038] dark:text-white">
                    Search Indexing Protection Active:
                  </p>
                  <p>
                    This draft URL is marked <code className="font-mono text-xs text-[#6D28D9] dark:text-[#22D3EE]">noindex, nofollow</code> and is automatically excluded from{' '}
                    <code className="font-mono text-xs text-[#6D28D9] dark:text-[#22D3EE]">sitemap.xml</code>. Once real tutorial content is added and its status is switched to published, the full reusable tutorial layout renders automatically and the URL is included in the next production build sitemap.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/tutorials"
                    className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-2xl inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={16} />
                    <span>Back to All Tutorials</span>
                  </Link>
                  <a
                    href="https://rajsocialbox.online/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-2xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9] inline-flex items-center gap-2"
                  >
                    <span>Explore Tools on RajSocialBox.online</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </div>
              </section>

              {/* 300x250 Banner below primary content section */}
              <AdsterraBanner300x250 />
            </div>

            {/* Desktop 160x300 Sidebar Advertising Area (>= 1024px) */}
            <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
              <AdsterraSidebarBanner160x300 />
            </div>
          </div>
        ) : (
          /* PUBLISHED TUTORIAL TEMPLATE — Renders ONLY populated sections out of all 15 supported sections */
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Article Body */}
            <div className="lg:col-span-8 space-y-8">
              {/* Section 2: Introduction */}
              {tutorial.introduction && (
                <section
                  id="introduction"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Introduction
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-purple-100/85">
                    {tutorial.introduction}
                  </p>
                  {tutorial.mainContent && tutorial.mainContent.length > 0 && (
                    <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600 dark:text-purple-100/85">
                      {tutorial.mainContent.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* 300x250 Banner below Introduction */}
              <AdsterraBanner300x250 />

              {/* Section 3: What Is This Tool? */}
              {tutorial.whatIsThisTool && (
                <section
                  id="what-is-this-tool"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    What Is This Tool?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-purple-100/85">
                    {tutorial.whatIsThisTool}
                  </p>
                </section>
              )}

              {/* Section 4: Purpose of the Tool */}
              {tutorial.purposeOfTool && tutorial.purposeOfTool.length > 0 && (
                <section
                  id="purpose"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Purpose of the Tool
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-base text-slate-600 dark:text-purple-100/85">
                    {tutorial.purposeOfTool.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-[#6D28D9] dark:text-[#22D3EE] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Section 5: When Should You Use It? */}
              {tutorial.whenShouldYouUseIt && tutorial.whenShouldYouUseIt.length > 0 && (
                <section
                  id="when-to-use"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    When Should You Use It?
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-base text-slate-600 dark:text-purple-100/85">
                    {tutorial.whenShouldYouUseIt.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <ListChecks size={18} className="text-[#EC4899] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Section 6: Requirements Before Starting */}
              {tutorial.requirementsBeforeStarting &&
                tutorial.requirementsBeforeStarting.length > 0 && (
                  <section
                    id="requirements"
                    className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                  >
                    <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                      Requirements Before Starting
                    </h2>
                    <ul className="mt-4 space-y-2 text-base text-slate-600 dark:text-purple-100/85 list-disc pl-5">
                      {tutorial.requirementsBeforeStarting.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </section>
                )}

              {/* Section 7: Step-by-Step Usage Instructions */}
              {tutorial.stepByStepInstructions && tutorial.stepByStepInstructions.length > 0 && (
                <section
                  id="step-by-step"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Step-by-Step Usage Instructions
                  </h2>
                  <ol className="mt-6 space-y-6">
                    {tutorial.stepByStepInstructions.map((step) => (
                      <li
                        key={step.stepNumber}
                        className="pb-6 last:pb-0 border-b last:border-b-0 border-purple-100 dark:border-purple-800/50"
                      >
                        <h3 className="text-lg font-bold text-[#1E1038] dark:text-white">
                          <span className="text-[#6D28D9] dark:text-[#EC4899] tabular-nums mr-2">
                            Step {step.stepNumber}.
                          </span>
                          {step.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-purple-100/85">
                          {step.description}
                        </p>
                        {step.image && (
                          <figure className="mt-4">
                            <div className="overflow-hidden rounded-2xl border border-purple-100 dark:border-purple-800/60">
                              <SafeImage
                                src={step.image.src}
                                alt={step.image.alt}
                                fallbackTitle={step.title}
                                className="w-full h-auto object-cover"
                              />
                            </div>
                            {step.image.caption && (
                              <figcaption className="mt-2 text-xs text-slate-500 dark:text-purple-200/70">
                                {step.image.caption}
                              </figcaption>
                            )}
                          </figure>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* Section 8: Input Field Explanation */}
              {tutorial.inputFieldExplanations && tutorial.inputFieldExplanations.length > 0 && (
                <section
                  id="input-fields"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Input Field Explanation
                  </h2>
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-purple-200 dark:border-purple-800 text-[#1E1038] dark:text-white">
                          <th className="py-3 pr-4 font-bold">Field</th>
                          <th className="py-3 pr-4 font-bold">Purpose</th>
                          <th className="py-3 font-bold">Example</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-100 dark:divide-purple-800/50 text-slate-600 dark:text-purple-100/85">
                        {tutorial.inputFieldExplanations.map((field) => (
                          <tr key={field.fieldName}>
                            <td className="py-3.5 pr-4 font-semibold text-[#1E1038] dark:text-white align-top">
                              {field.fieldName}
                              {field.required ? ' *' : ''}
                            </td>
                            <td className="py-3.5 pr-4 align-top">{field.purpose}</td>
                            <td className="py-3.5 align-top font-mono text-xs">
                              {field.exampleValue ?? '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Section 9: Example */}
              {tutorial.examples && tutorial.examples.length > 0 && (
                <section
                  id="examples"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Example
                  </h2>
                  <div className="mt-5 space-y-5">
                    {tutorial.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800/50 p-5 space-y-2.5"
                      >
                        <h3 className="text-base font-bold text-[#1E1038] dark:text-white">
                          {ex.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-purple-100/85">
                          <strong className="text-[#1E1038] dark:text-white">Input: </strong>
                          {ex.inputSummary}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-purple-100/85">
                          <strong className="text-[#1E1038] dark:text-white">Output: </strong>
                          {ex.outputSummary}
                        </p>
                        {ex.notes && (
                          <p className="text-xs text-slate-500 dark:text-purple-200/75 pt-1">
                            {ex.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Additional Screenshots Gallery (if supplied) */}
              {tutorial.images && tutorial.images.length > 0 && (
                <section className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow space-y-5">
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Visual Walkthrough Screenshots
                  </h2>
                  <div className="grid grid-cols-1 gap-5">
                    {tutorial.images.map((img, i) => (
                      <figure key={i}>
                        <div className="overflow-hidden rounded-2xl border border-purple-100 dark:border-purple-800/60">
                          <SafeImage
                            src={img.src}
                            alt={img.alt}
                            fallbackTitle={tutorial.title}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                        {img.caption && (
                          <figcaption className="mt-2 text-xs text-slate-500 dark:text-purple-200/70">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {/* Additional Structured Tables (if supplied) */}
              {tutorial.tables && tutorial.tables.length > 0 && (
                <section
                  id="reference-tables"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow space-y-6"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Reference Tables
                  </h2>
                  {tutorial.tables.map((table, idx) => (
                    <div key={idx} className="overflow-x-auto">
                      {table.caption && (
                        <h3 className="text-sm font-bold text-[#6D28D9] dark:text-purple-300 mb-3">
                          {table.caption}
                        </h3>
                      )}
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-purple-200 dark:border-purple-800 text-[#1E1038] dark:text-white">
                            {table.headers.map((header, hi) => (
                              <th key={hi} className="py-3 pr-4 font-bold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-purple-100 dark:divide-purple-800/50 text-slate-600 dark:text-purple-100/85 tabular-nums">
                          {table.rows.map((row, ri) => (
                            <tr key={ri}>
                              {row.map((cell, ci) => (
                                <td key={ci} className="py-3 pr-4 align-top">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </section>
              )}

              {/* Section 10: Understanding the Result */}
              {tutorial.understandingTheResult && tutorial.understandingTheResult.length > 0 && (
                <section
                  id="understanding-result"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Understanding the Result
                  </h2>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-slate-600 dark:text-purple-100/85">
                    {tutorial.understandingTheResult.map((item, i) => (
                      <p key={i}>{item}</p>
                    ))}
                  </div>
                </section>
              )}

              {/* Section 11: Common Mistakes */}
              {tutorial.commonMistakes && tutorial.commonMistakes.length > 0 && (
                <section
                  id="common-mistakes"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Common Mistakes
                  </h2>
                  <ul className="mt-4 space-y-3 text-base text-slate-600 dark:text-purple-100/85">
                    {tutorial.commonMistakes.map((mistake, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <AlertTriangle size={18} className="text-[#EC4899] shrink-0 mt-1" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Section 12: Tips for Better Results */}
              {tutorial.tipsForBetterResults && tutorial.tipsForBetterResults.length > 0 && (
                <section
                  id="tips"
                  className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow"
                >
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white">
                    Tips for Better Results
                  </h2>
                  <ul className="mt-4 space-y-3 text-base text-slate-600 dark:text-purple-100/85">
                    {tutorial.tipsForBetterResults.map((tip, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Lightbulb size={18} className="text-[#06B6D4] shrink-0 mt-1" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Section 13: Frequently Asked Questions */}
              {tutorial.faqs && tutorial.faqs.length > 0 && (
                <section id="faqs">
                  <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white mb-5">
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion items={tutorial.faqs} />
                </section>
              )}

              {/* Section 15: Visit Actual Social Media Tool Button */}
              {tutorial.actualToolUrl && (
                <section className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 sm:p-8 rsb-card-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div>
                    <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#06B6D4]">
                      COMPANION TOOL ON RAJTOOLBOX NETWORK
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-[#1E1038] dark:text-white">
                      Ready to Practice with {tutorial.toolName}?
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-purple-100/75">
                      Open the actual tool page in a new tab while keeping this walkthrough handy.
                    </p>
                  </div>
                  <a
                    href={tutorial.actualToolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3.5 rounded-2xl inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>{tutorial.actualToolButtonLabel ?? 'Visit Actual Social Media Tool'}</span>
                    <ExternalLink size={16} />
                  </a>
                </section>
              )}
            </div>

            {/* Right Sidebar: Dynamic Table of Contents */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {tocItems.length > 0 && (
                <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 rsb-card-shadow">
                  <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#6D28D9] dark:text-purple-300 mb-4">
                    ON THIS PAGE
                  </p>
                  <nav aria-label="Tutorial table of contents">
                    <ul className="space-y-2.5 text-sm">
                      {tocItems.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}

              <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-6 rsb-card-shadow">
                <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-2">
                  EDITORIAL NOTE
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-purple-100/80">
                  Written by <strong className="text-[#1E1038] dark:text-white">{tutorial.author}</strong>{' '}
                  for {SITE_CONFIG.name}. Social media tools are hosted separately on{' '}
                  <a
                    href="https://rajsocialbox.online/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:underline"
                  >
                    RajSocialBox.online
                  </a>
                  .
                </p>
              </div>

              {/* Desktop 160x300 Sidebar Advertising Area (>= 1024px) */}
              <AdsterraSidebarBanner160x300 />
            </aside>
          </div>
        )}

        {/* Native Banner between main article content and Related Tutorials */}
        <AdsterraNativeBanner />

        {/* Section 14: Related Tutorials */}
        {relatedTutorials.length > 0 && (
          <section className="mt-14 pt-10 border-t border-purple-100 dark:border-purple-900/50">
            <h2 className="text-2xl font-extrabold text-[#1E1038] dark:text-white mb-6">
              Related Tutorials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTutorials.map((rel) => (
                <TutorialCard
                  key={rel.id}
                  tutorial={rel}
                  bookmarked={isBookmarked(rel.slug)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
