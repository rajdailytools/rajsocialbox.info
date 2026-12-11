export type PlatformFilter = 'All' | 'Instagram' | 'Facebook' | 'YouTube' | 'Multi-Platform';

export type CategoryIconName =
  | 'Instagram'
  | 'Share2'
  | 'Youtube'
  | 'UserSquare2'
  | 'Hash'
  | 'AtSign'
  | 'PenTool'
  | 'Image'
  | 'Video'
  | 'Activity'
  | 'BarChart3'
  | 'Calendar'
  | 'Megaphone'
  | 'TrendingUp'
  | 'BookOpen';

export interface TutorialCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  platform: Exclude<PlatformFilter, 'All'>;
  description: string;
  learningFocus: string;
  icon: CategoryIconName;
  featuredOnHome: boolean;
  updatedDate: string;
}

export const TUTORIAL_CATEGORIES: TutorialCategory[] = [
  {
    id: 'instagram-tools-tutorials',
    slug: 'instagram-tools-tutorials',
    name: 'Instagram Tools Tutorials',
    shortName: 'Instagram Guides',
    platform: 'Instagram',
    description:
      'Step-by-step tutorials focused on using Instagram caption, bio, hashtag, and engagement tools responsibly.',
    learningFocus: 'Profile optimization, caption structure, and practical Instagram workflow tutorials.',
    icon: 'Instagram',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'facebook-tools-tutorials',
    slug: 'facebook-tools-tutorials',
    name: 'Facebook Tools Tutorials',
    shortName: 'Facebook Guides',
    platform: 'Facebook',
    description:
      'Educational walkthroughs for planning Facebook Page posts, formatting copy, and organizing community publishing.',
    learningFocus: 'Page content formatting, community post structure, and tool walkthroughs for Facebook.',
    icon: 'Share2',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'youtube-tools-tutorials',
    slug: 'youtube-tools-tutorials',
    name: 'YouTube Tools Tutorials',
    shortName: 'YouTube Guides',
    platform: 'YouTube',
    description:
      'Practical guides covering YouTube title ideation, description structuring, and video publishing workflows.',
    learningFocus: 'Clear video titles, viewer-friendly packaging, and structured YouTube tool walkthroughs.',
    icon: 'Youtube',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'social-media-bio-guides',
    slug: 'social-media-bio-guides',
    name: 'Social Media Bio Guides',
    shortName: 'Bio Guides',
    platform: 'Multi-Platform',
    description:
      'Learn how to write concise, readable profile bios and use bio generator tools across major social platforms.',
    learningFocus: 'Clear positioning lines, character limits, and structured bio drafting.',
    icon: 'UserSquare2',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'caption-and-hashtag-guides',
    slug: 'caption-and-hashtag-guides',
    name: 'Caption and Hashtag Guides',
    shortName: 'Hashtag Guides',
    platform: 'Multi-Platform',
    description:
      'Tutorials teaching how to use caption and hashtag generators thoughtfully to improve clarity and topic relevance.',
    learningFocus: 'Hook writing, readable spacing, and relevant hashtag grouping.',
    icon: 'Hash',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'username-generator-tutorials',
    slug: 'username-generator-tutorials',
    name: 'Username Generator Tutorials',
    shortName: 'Username Guides',
    platform: 'Multi-Platform',
    description:
      'Guidance on brainstorming memorable social handles with username generators and verifying platform availability manually.',
    learningFocus: 'Handle naming clarity, brand consistency, and readable username formats.',
    icon: 'AtSign',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'content-creation-guides',
    slug: 'content-creation-guides',
    name: 'Content Creation Guides',
    shortName: 'Content Creation',
    platform: 'Multi-Platform',
    description:
      'Foundational content planning, scripting, and publishing guides designed for creators and small teams.',
    learningFocus: 'Repeatable content workflows from initial idea to final review.',
    icon: 'PenTool',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'social-media-image-guides',
    slug: 'social-media-image-guides',
    name: 'Social Media Image Guides',
    shortName: 'Image Guides',
    platform: 'Multi-Platform',
    description:
      'Practical tutorials on aspect ratios, image resizing workflows, and clean visual presentation for social feeds.',
    learningFocus: 'Clean dimensions, framing basics, and consistent visual templates.',
    icon: 'Image',
    featuredOnHome: true,
    updatedDate: '2026-12-11',
  },
  {
    id: 'video-content-guides',
    slug: 'video-content-guides',
    name: 'Video Content Guides',
    shortName: 'Video Guides',
    platform: 'YouTube',
    description:
      'Educational articles on planning short-form and long-form social videos, hooks, pacing, and metadata.',
    learningFocus: 'Story structure, clear opening hooks, and audience-first video planning.',
    icon: 'Video',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
  {
    id: 'engagement-rate-guides',
    slug: 'engagement-rate-guides',
    name: 'Engagement Rate Guides',
    shortName: 'Engagement Guides',
    platform: 'Instagram',
    description:
      'Understand engagement rate formulas, how calculators interpret public metrics, and what engagement numbers mean in context.',
    learningFocus: 'Transparent engagement formulas and realistic interpretation of interactions.',
    icon: 'Activity',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
  {
    id: 'social-media-analytics-education',
    slug: 'social-media-analytics-education',
    name: 'Social Media Analytics Education',
    shortName: 'Analytics Education',
    platform: 'Multi-Platform',
    description:
      'Plain-English explanations of reach, impressions, saves, watch time, and how native platform insights work.',
    learningFocus: 'Reading native platform dashboards accurately without vanity-metric confusion.',
    icon: 'BarChart3',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
  {
    id: 'content-calendar-guides',
    slug: 'content-calendar-guides',
    name: 'Content Calendar Guides',
    shortName: 'Calendar Guides',
    platform: 'Multi-Platform',
    description:
      'Learn how to build a sustainable posting schedule using simple content calendar tools and batching routines.',
    learningFocus: 'Weekly cadence planning, topic pillars, and stress-free scheduling.',
    icon: 'Calendar',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
  {
    id: 'social-media-marketing-basics',
    slug: 'social-media-marketing-basics',
    name: 'Social Media Marketing Basics',
    shortName: 'Marketing Basics',
    platform: 'Multi-Platform',
    description:
      'Core educational fundamentals covering audience clarity, brand voice, call-to-action ethics, and channel selection.',
    learningFocus: 'Audience-first messaging and practical marketing fundamentals.',
    icon: 'Megaphone',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
  {
    id: 'social-media-growth-education',
    slug: 'social-media-growth-education',
    name: 'Social Media Growth Education',
    shortName: 'Social Media Growth',
    platform: 'Multi-Platform',
    description:
      'Sustainable, policy-safe education on consistency, content quality, community replies, and long-term audience building.',
    learningFocus: 'Organic audience habits, retention fundamentals, and ethical growth practices.',
    icon: 'TrendingUp',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
  {
    id: 'beginner-social-media-guides',
    slug: 'beginner-social-media-guides',
    name: 'Beginner Social Media Guides',
    shortName: 'Beginner Guides',
    platform: 'Multi-Platform',
    description:
      'Friendly starting guides written in plain language for newcomers learning social media tools for the first time.',
    learningFocus: 'Step-by-step orientation for first-time creators, students, and small business owners.',
    icon: 'BookOpen',
    featuredOnHome: false,
    updatedDate: '2026-12-11',
  },
];

export function getCategoryBySlug(slug: string): TutorialCategory | undefined {
  return TUTORIAL_CATEGORIES.find((cat) => cat.slug === slug);
}
