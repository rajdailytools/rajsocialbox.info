import { ArrowLeft, Compass, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) – RajSocialBox.info"
        description="The page you requested could not be found on RajSocialBox.info."
        canonicalPath="/404"
        noindex
        nofollow
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <div className="rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/50 p-8 sm:p-12 rsb-card-shadow">
          <p className="font-mono text-sm font-bold tracking-[0.2em] text-[#EC4899]">ERROR 404</p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1E1038] dark:text-white">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-purple-100/80 max-w-lg mx-auto">
            The tutorial or category URL you visited does not exist or may have been moved. Browse
            our tutorial directory or return to the homepage to continue learning.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/"
              className="rsb-gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-2xl inline-flex items-center gap-2"
            >
              <Home size={16} />
              <span>Return Home</span>
            </Link>
            <Link
              to="/tutorials"
              className="px-5 py-3 rounded-2xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9] inline-flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              <span>All Tutorials</span>
            </Link>
            <Link
              to="/categories"
              className="px-5 py-3 rounded-2xl border border-purple-200 dark:border-purple-700 text-sm font-semibold text-[#1E1038] dark:text-white hover:border-[#6D28D9] inline-flex items-center gap-2"
            >
              <Compass size={16} />
              <span>Browse Categories</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
