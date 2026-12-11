import type { PlatformFilter } from './categories';

export type TutorialStatus = 'draft' | 'published';

export interface TutorialStep {
  stepNumber: number;
  title: string;
  description: string;
  image?: {
    src: string;
    alt: string;
    caption?: string;
  };
}

export interface TutorialInputField {
  fieldName: string;
  purpose: string;
  required?: boolean;
  exampleValue?: string;
}

export interface TutorialExample {
  title: string;
  inputSummary: string;
  outputSummary: string;
  notes?: string;
}

export interface TutorialTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface TutorialScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface TutorialFAQ {
  question: string;
  answer: string;
}

/**
 * Reusable Tutorial CMS Schema for RajSocialBox.info
 *
 * HOW TO PUBLISH A TUTORIAL:
 * 1. Add real author-provided text, steps, examples, screenshots, and the actual tool URL below.
 * 2. Update `publishedDate` and `updatedDate` (YYYY-MM-DD).
 * 3. Change `status` from 'draft' to 'published'.
 * 4. Run `npm run build` — the tutorial and its category will automatically appear in sitemap.xml!
 *
 * IMPORTANT:
 * - Only sections with real content provided are rendered on the Tutorial Detail Page.
 * - Draft entries are strictly excluded from sitemap.xml and marked `noindex, nofollow`.
 */
export interface TutorialArticle {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  additionalCategorySlugs?: string[];
  platform: Exclude<PlatformFilter, 'All'>;
  toolName: string;
  shortDescription: string;
  keywords: string[];

  // Optional rich tutorial sections (only rendered when populated)
  introduction?: string;
  whatIsThisTool?: string;
  purposeOfTool?: string[];
  whenShouldYouUseIt?: string[];
  requirementsBeforeStarting?: string[];
  mainContent?: string[];
  stepByStepInstructions?: TutorialStep[];
  inputFieldExplanations?: TutorialInputField[];
  examples?: TutorialExample[];
  understandingTheResult?: string[];
  commonMistakes?: string[];
  tipsForBetterResults?: string[];
  tables?: TutorialTable[];
  images?: TutorialScreenshot[];
  faqs?: TutorialFAQ[];
  relatedTutorialSlugs?: string[];

  // Companion tool link (e.g. actual page on https://rajsocialbox.online/)
  actualToolUrl?: string;
  actualToolButtonLabel?: string;

  // SEO & publishing metadata
  seoTitle: string;
  metaDescription: string;
  author: string;
  publishedDate?: string;
  updatedDate: string;
  status: TutorialStatus;
  featured: boolean;
  popular: boolean;
  beginnerFriendly: boolean;
}

/**
 * INITIAL ARTICLES — ONLY FOUR DRAFT-READY ENTRIES
 *
 * All four entries remain in `draft` status with no fabricated usage steps,
 * screenshots, or examples until real tutorial content is provided by Raj Singh Sengar.
 */
export const TUTORIAL_ARTICLES: TutorialArticle[] = [
  {
    id: 'tut-instagram-caption-generator',
    title: 'How to Use an Instagram Caption Generator',
    slug: 'how-to-use-an-instagram-caption-generator',
    categorySlug: 'caption-and-hashtag-guides',
    additionalCategorySlugs: ['instagram-tools-tutorials', 'beginner-social-media-guides'],
    platform: 'Instagram',
    toolName: 'Instagram Caption Generator',
    shortDescription:
      'Draft tutorial entry reserved for the official step-by-step walkthrough on using an Instagram Caption Generator.',
    keywords: ['instagram', 'caption generator', 'captions', 'instagram tools', 'content writing'],
    relatedTutorialSlugs: [
      'how-to-use-a-social-media-hashtag-generator',
      'how-to-use-an-instagram-engagement-rate-calculator',
    ],
    seoTitle: 'How to Use an Instagram Caption Generator – RajSocialBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use an Instagram Caption Generator on RajSocialBox.info.',
    author: 'Raj Singh Sengar',
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: true,
  },
  {
    id: 'tut-social-media-hashtag-generator',
    title: 'How to Use a Social Media Hashtag Generator',
    slug: 'how-to-use-a-social-media-hashtag-generator',
    categorySlug: 'caption-and-hashtag-guides',
    additionalCategorySlugs: ['social-media-growth-education', 'beginner-social-media-guides'],
    platform: 'Multi-Platform',
    toolName: 'Social Media Hashtag Generator',
    shortDescription:
      'Draft tutorial entry reserved for the official step-by-step walkthrough on using a Social Media Hashtag Generator.',
    keywords: ['hashtag generator', 'hashtags', 'social media', 'discovery', 'instagram', 'facebook'],
    relatedTutorialSlugs: [
      'how-to-use-an-instagram-caption-generator',
      'how-to-use-a-youtube-title-generator',
    ],
    seoTitle: 'How to Use a Social Media Hashtag Generator – RajSocialBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use a Social Media Hashtag Generator on RajSocialBox.info.',
    author: 'Raj Singh Sengar',
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: true,
  },
  {
    id: 'tut-youtube-title-generator',
    title: 'How to Use a YouTube Title Generator',
    slug: 'how-to-use-a-youtube-title-generator',
    categorySlug: 'youtube-tools-tutorials',
    additionalCategorySlugs: ['video-content-guides', 'content-creation-guides'],
    platform: 'YouTube',
    toolName: 'YouTube Title Generator',
    shortDescription:
      'Draft tutorial entry reserved for the official step-by-step walkthrough on using a YouTube Title Generator.',
    keywords: ['youtube', 'title generator', 'video titles', 'youtube tools', 'content creation'],
    relatedTutorialSlugs: [
      'how-to-use-a-social-media-hashtag-generator',
      'how-to-use-an-instagram-caption-generator',
    ],
    seoTitle: 'How to Use a YouTube Title Generator – RajSocialBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use a YouTube Title Generator on RajSocialBox.info.',
    author: 'Raj Singh Sengar',
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: true,
  },
  {
    id: 'tut-instagram-engagement-rate-calculator',
    title: 'How to Use an Instagram Engagement Rate Calculator',
    slug: 'how-to-use-an-instagram-engagement-rate-calculator',
    categorySlug: 'engagement-rate-guides',
    additionalCategorySlugs: ['instagram-tools-tutorials', 'social-media-analytics-education'],
    platform: 'Instagram',
    toolName: 'Instagram Engagement Rate Calculator',
    shortDescription:
      'Draft tutorial entry reserved for the official step-by-step walkthrough on using an Instagram Engagement Rate Calculator.',
    keywords: ['instagram', 'engagement rate', 'calculator', 'analytics education', 'metrics'],
    relatedTutorialSlugs: [
      'how-to-use-an-instagram-caption-generator',
      'how-to-use-a-social-media-hashtag-generator',
    ],
    seoTitle: 'How to Use an Instagram Engagement Rate Calculator – RajSocialBox.info',
    metaDescription:
      'Step-by-step tutorial on how to use an Instagram Engagement Rate Calculator on RajSocialBox.info.',
    author: 'Raj Singh Sengar',
    updatedDate: '2026-12-11',
    status: 'draft',
    featured: true,
    popular: true,
    beginnerFriendly: false,
  },
];

/**
 * Checks whether a tutorial has genuine published content ready for public indexing.
 */
export function isPublishableTutorial(tutorial: TutorialArticle): boolean {
  if (tutorial.status !== 'published') return false;
  const hasRealContent = Boolean(
    (tutorial.introduction && tutorial.introduction.trim().length > 0) ||
      (tutorial.whatIsThisTool && tutorial.whatIsThisTool.trim().length > 0) ||
      (tutorial.mainContent && tutorial.mainContent.length > 0) ||
      (tutorial.stepByStepInstructions && tutorial.stepByStepInstructions.length > 0)
  );
  return hasRealContent;
}

export function getPublishedTutorials(): TutorialArticle[] {
  return TUTORIAL_ARTICLES.filter(isPublishableTutorial);
}

export function getDraftTutorials(): TutorialArticle[] {
  return TUTORIAL_ARTICLES.filter((t) => !isPublishableTutorial(t));
}

export function getTutorialBySlug(slug: string): TutorialArticle | undefined {
  return TUTORIAL_ARTICLES.find((t) => t.slug === slug);
}

export function getTutorialsByCategory(
  categorySlug: string,
  options: { includeDrafts?: boolean } = { includeDrafts: false }
): TutorialArticle[] {
  return TUTORIAL_ARTICLES.filter((t) => {
    const matchesCategory =
      t.categorySlug === categorySlug ||
      (t.additionalCategorySlugs?.includes(categorySlug) ?? false);
    if (!matchesCategory) return false;
    return options.includeDrafts ? true : isPublishableTutorial(t);
  });
}

export function getRelatedTutorials(tutorial: TutorialArticle): TutorialArticle[] {
  const explicitSlugs = tutorial.relatedTutorialSlugs ?? [];
  const resolved: TutorialArticle[] = [];

  for (const slug of explicitSlugs) {
    const found = TUTORIAL_ARTICLES.find((t) => t.slug === slug && t.slug !== tutorial.slug);
    if (found) resolved.push(found);
  }

  if (resolved.length < 3) {
    for (const candidate of TUTORIAL_ARTICLES) {
      if (
        candidate.slug !== tutorial.slug &&
        !resolved.some((r) => r.slug === candidate.slug) &&
        (candidate.categorySlug === tutorial.categorySlug || candidate.platform === tutorial.platform)
      ) {
        resolved.push(candidate);
      }
      if (resolved.length >= 3) break;
    }
  }

  return resolved;
}
