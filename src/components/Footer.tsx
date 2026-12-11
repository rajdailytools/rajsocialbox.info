import { ArrowRight, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { SITE_CONFIG } from '../content/siteConfig';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const topCategories = TUTORIAL_CATEGORIES.slice(0, 6);

  return (
    <footer className="mt-20 bg-white dark:bg-[#120A24] border-t border-purple-100 dark:border-purple-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column — exact RajSocialBox.online Screenshot 2 structure */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo size="lg" />

            <p className="text-lg font-medium text-[#2E1A47] dark:text-purple-100">
              “{SITE_CONFIG.tagline}”
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/75 max-w-md">
              Educational social media tool tutorials, step-by-step usage guides, and practical
              content creation resources for creators, marketers, and beginners. Dedicated purely
              to learning and clear documentation.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#2E1A47] dark:text-purple-100 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors underline decoration-purple-300 dark:decoration-purple-700 underline-offset-4"
              >
                <Mail size={18} className="text-[#EC4899] shrink-0" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>

              <div className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-purple-100/80">
                <ShieldCheck size={18} className="text-[#06B6D4] shrink-0 mt-0.5" />
                <span>
                  Founder: <strong className="font-semibold text-[#1E1038] dark:text-white">{SITE_CONFIG.founder}</strong>
                  {' · '}
                  {SITE_CONFIG.parentBrand}
                </span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-4">
              Categories
            </h2>
            <ul className="space-y-3 text-sm sm:text-[15px]">
              {topCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6D28D9] dark:text-purple-300 hover:text-[#EC4899] transition-colors"
                >
                  <span>View All 15 Categories</span>
                  <ArrowRight size={15} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Tutorial Hub & Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-4">
              Tutorial Hub
            </h2>
            <ul className="space-y-3 text-sm sm:text-[15px]">
              <li>
                <Link
                  to="/"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/tutorials"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  All Tutorials
                </Link>
              </li>
              <li>
                <Link
                  to="/category/content-creation-guides"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Content Creation
                </Link>
              </li>
              <li>
                <Link
                  to="/category/social-media-growth-education"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Social Media Growth
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & RajToolBox Network Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#EC4899] mb-4">
              Trust & Network
            </h2>
            <ul className="space-y-3 text-sm sm:text-[15px]">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-slate-600 dark:text-purple-100/80 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li className="pt-2 border-t border-purple-100 dark:border-purple-900/50">
                <a
                  href="https://rajsocialbox.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6D28D9] dark:text-[#22D3EE] hover:text-[#EC4899] transition-colors"
                >
                  <span>RajSocialBox.online</span>
                  <ExternalLink size={14} />
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-slate-500 dark:text-purple-200/70 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-purple-100 dark:border-purple-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-purple-200/65">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.parentBrand}. Founded by{' '}
            {SITE_CONFIG.founder}.
          </p>
          <p>Educational guides & tutorials only. Social media tools are hosted on RajSocialBox.online.</p>
        </div>
      </div>
    </footer>
  );
}
