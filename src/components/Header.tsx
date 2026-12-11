import { ChevronDown, ExternalLink, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

export const ALL_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Tutorials', to: '/tutorials' },
  { label: 'Instagram Guides', to: '/category/instagram-tools-tutorials' },
  { label: 'Facebook Guides', to: '/category/facebook-tools-tutorials' },
  { label: 'YouTube Guides', to: '/category/youtube-tools-tutorials' },
  { label: 'Content Creation', to: '/category/content-creation-guides' },
  { label: 'Hashtag Guides', to: '/category/caption-and-hashtag-guides' },
  { label: 'Social Media Growth', to: '/category/social-media-growth-education' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
] as const;

const DESKTOP_PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Tutorials', to: '/tutorials' },
  { label: 'Instagram Guides', to: '/category/instagram-tools-tutorials' },
  { label: 'YouTube Guides', to: '/category/youtube-tools-tutorials' },
] as const;

const DESKTOP_TOPIC_DROPDOWN_LINKS = [
  { label: 'Facebook Guides', to: '/category/facebook-tools-tutorials' },
  { label: 'Content Creation', to: '/category/content-creation-guides' },
  { label: 'Hashtag Guides', to: '/category/caption-and-hashtag-guides' },
  { label: 'Social Media Growth', to: '/category/social-media-growth-education' },
  { label: 'All 15 Categories', to: '/categories' },
] as const;

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [topicsOpen, setTopicsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setTopicsOpen(false);
  }, [location.pathname, location.search]);

  // Close topics dropdown on outside click or Escape
  useEffect(() => {
    if (!topicsOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTopicsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTopicsOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [topicsOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive
        ? 'text-[#6D28D9] dark:text-[#EC4899] font-semibold'
        : 'text-[#3F2E56] dark:text-purple-100/85 hover:text-[#6D28D9] dark:hover:text-[#EC4899]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#160D2B]/95 backdrop-blur-md border-b border-purple-100 dark:border-purple-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Logo */}
        <BrandLogo />

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {DESKTOP_PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={navLinkClass}
            >
              {item.label}
            </NavLink>
          ))}

          {/* Topic Guides Dropdown (houses Facebook Guides, Content Creation, Hashtag Guides, Social Media Growth) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setTopicsOpen((prev) => !prev)}
              aria-expanded={topicsOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 text-[#3F2E56] dark:text-purple-100/85 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors duration-150 cursor-pointer"
            >
              <span>More Guides</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-150 ${topicsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {topicsOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-56 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/60 rsb-card-shadow py-2 z-50"
              >
                {DESKTOP_TOPIC_DROPDOWN_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    role="menuitem"
                    to={item.to}
                    className="block px-4 py-2.5 text-sm font-medium text-[#2E1A47] dark:text-purple-100 hover:bg-[#FAF5FF] dark:hover:bg-purple-900/40 hover:text-[#6D28D9] dark:hover:text-[#EC4899] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Zone 3: Exact RajSocialBox Right Utility Buttons (Search, Dark/Light Toggle, Mobile Menu) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search tutorials"
            title="Search tutorials"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/60 inline-flex items-center justify-center text-[#6D28D9] dark:text-purple-300 hover:border-[#6D28D9]/40 hover:bg-[#FAF5FF] dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
          >
            <Search size={19} strokeWidth={2.1} />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/60 inline-flex items-center justify-center text-[#EC4899] dark:text-[#F472B6] hover:border-[#EC4899]/40 hover:bg-[#FAF5FF] dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={19} strokeWidth={2.1} /> : <Moon size={19} strokeWidth={2.1} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/60 inline-flex items-center justify-center text-[#1E1038] dark:text-white hover:border-[#6D28D9]/40 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={20} strokeWidth={2.1} /> : <Menu size={20} strokeWidth={2.1} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — displays all 10 required links cleanly */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-purple-100 dark:border-purple-900/60 bg-white dark:bg-[#160D2B] px-4 py-5 shadow-lg">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {ALL_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FAF5FF] dark:bg-purple-900/40 text-[#6D28D9] dark:text-[#EC4899] font-semibold'
                      : 'text-[#2E1A47] dark:text-purple-100 hover:bg-[#FAF5FF] dark:hover:bg-purple-900/30'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-purple-100 dark:border-purple-900/50 flex items-center justify-between gap-3">
            <Link
              to="/categories"
              className="text-sm font-semibold text-[#6D28D9] dark:text-purple-300"
            >
              Browse All 15 Categories
            </Link>
            <a
              href="https://rajsocialbox.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EC4899]"
            >
              <span>RajSocialBox.online</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
