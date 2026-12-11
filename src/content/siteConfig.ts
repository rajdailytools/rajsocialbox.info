export interface StaticPublicPage {
  path: string;
  title: string;
  description: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

export const SITE_CONFIG = {
  name: 'RajSocialBox.info',
  shortName: 'RajSocialBox',
  domainSuffix: '.info',
  url: 'https://rajsocialbox.info',
  tagline: 'Learn Social Media Tools. Create Better Content. Grow Smarter.',
  heroHeadlinePrefix: 'Learn Social Media Tools',
  heroHeadlineAccent: 'Step by Step',
  heroDescription:
    'Learn how to use social media tools with practical tutorials, easy instructions and helpful content creation guides.',
  parentBrand: 'RajToolBox Network',
  founder: 'Raj Singh Sengar',
  contactEmail: 'rajtoolboxofficial@gmail.com',
  relatedSites: [
    {
      name: 'RajSocialBox.online',
      url: 'https://rajsocialbox.online/',
      role: 'Companion Social Media Tools Platform',
      description:
        'Use practical browser-based social media tools directly on RajSocialBox.online, then return to RajSocialBox.info for step-by-step tutorials and educational guides.',
    },
  ],
  assets: {
    heroWorkspace: '/src/assets/images/hero_creator_workspace_1796989197247.jpg',
    learningStudio: '/src/assets/images/learning_resources_studio_1796989195608.jpg',
    videoProduction: '/src/assets/images/video_content_production_1796989197582.jpg',
  },
  siteLastModified: '2026-12-11',
} as const;

export const STATIC_PUBLIC_PAGES: StaticPublicPage[] = [
  {
    path: '/',
    title: 'RajSocialBox.info – Learn Social Media Tools Step by Step',
    description:
      'Learn how to use social media tools with practical tutorials, easy instructions, and helpful content creation guides on RajSocialBox.info.',
    lastmod: '2026-12-11',
    changefreq: 'weekly',
    priority: '1.0',
  },
  {
    path: '/tutorials',
    title: 'All Social Media Tool Tutorials – RajSocialBox.info',
    description:
      'Browse and search social media tool tutorials, step-by-step usage walkthroughs, and content creation guides on RajSocialBox.info.',
    lastmod: '2026-12-11',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    path: '/categories',
    title: 'Tutorial Categories – RajSocialBox.info',
    description:
      'Explore all 15 expandable social media learning categories covering Instagram, Facebook, YouTube, captions, hashtags, analytics education, and more.',
    lastmod: '2026-12-11',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    path: '/about',
    title: 'About Us – RajSocialBox.info | RajToolBox Network',
    description:
      'Learn about RajSocialBox.info, founded by Raj Singh Sengar under the RajToolBox Network to provide honest, step-by-step social media tool tutorials.',
    lastmod: '2026-12-11',
    changefreq: 'monthly',
    priority: '0.6',
  },
  {
    path: '/contact',
    title: 'Contact Us – RajSocialBox.info',
    description:
      'Contact Raj Singh Sengar and the RajSocialBox.info editorial team for tutorial requests, feedback, or corrections.',
    lastmod: '2026-12-11',
    changefreq: 'monthly',
    priority: '0.5',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy – RajSocialBox.info',
    description:
      'Read the Privacy Policy for RajSocialBox.info, an educational social media tutorial website operated by RajToolBox Network.',
    lastmod: '2026-12-11',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions – RajSocialBox.info',
    description:
      'Review the Terms and Conditions for reading tutorials and educational guides on RajSocialBox.info.',
    lastmod: '2026-12-11',
    changefreq: 'yearly',
    priority: '0.3',
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer – RajSocialBox.info',
    description:
      'Important educational disclaimer regarding social media tools, platform policies, and third-party trademarks on RajSocialBox.info.',
    lastmod: '2026-12-11',
    changefreq: 'yearly',
    priority: '0.3',
  },
];
