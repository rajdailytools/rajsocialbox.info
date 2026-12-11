import { ArrowRight, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCategoryBySlug } from '../content/categories';
import { isPublishableTutorial, type TutorialArticle } from '../content/tutorials';
import { CategoryIcon } from './CategoryIcon';

interface TutorialCardProps {
  tutorial: TutorialArticle;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}

export function TutorialCard({
  tutorial,
  bookmarked,
  onToggleBookmark,
}: TutorialCardProps) {
  const category = getCategoryBySlug(tutorial.categorySlug);
  const published = isPublishableTutorial(tutorial);

  return (
    <article className="group flex flex-col justify-between rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/45 p-6 rsb-card-shadow transition-transform duration-150 hover:-translate-y-0.5">
      <div>
        {/* Exact RajSocialBox card top row: soft lavender icon box + unboxed category label + bookmark button */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF5FF] dark:bg-purple-950/75 text-[#6D28D9] dark:text-purple-300 inline-flex items-center justify-center shrink-0">
            <CategoryIcon name={category?.icon ?? 'BookOpen'} size={22} />
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-bold tracking-[0.08em] uppercase text-[#6D28D9] dark:text-purple-300 truncate">
              {tutorial.platform}
            </span>
            <button
              type="button"
              onClick={() => onToggleBookmark(tutorial.slug)}
              aria-label={bookmarked ? `Remove bookmark for ${tutorial.title}` : `Bookmark ${tutorial.title}`}
              aria-pressed={bookmarked}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                bookmarked
                  ? 'text-[#EC4899] bg-[#EC4899]/10'
                  : 'text-slate-400 hover:text-[#6D28D9] dark:hover:text-purple-300'
              }`}
            >
              <Bookmark size={17} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="text-xl font-bold leading-snug text-[#1E1038] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] transition-colors">
          <Link to={`/tutorials/${tutorial.slug}`} className="focus:outline-none">
            {tutorial.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-purple-100/75 line-clamp-3">
          {tutorial.shortDescription}
        </p>

        {/* Quiet unboxed metadata line */}
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-purple-200/65">
          <span>{category?.shortName ?? 'Tutorial'}</span>
          <span aria-hidden="true">·</span>
          <span>By {tutorial.author}</span>
          {published && tutorial.publishedDate && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={tutorial.publishedDate} className="tabular-nums">
                {tutorial.publishedDate}
              </time>
            </>
          )}
        </div>
      </div>

      {/* Bottom divider & action row matching Screenshot 1 */}
      <div className="mt-6 pt-4 border-t border-purple-100/90 dark:border-purple-800/45 flex items-center justify-between gap-3">
        <Link
          to={`/tutorials/${tutorial.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6D28D9] dark:text-[#C4B5FD] hover:text-[#EC4899] dark:hover:text-[#EC4899] transition-colors whitespace-nowrap"
        >
          <span>{published ? 'Read Tutorial' : 'View Draft Outline'}</span>
          <ArrowRight size={15} className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>

        <span
          className={`text-xs font-semibold tracking-wide uppercase whitespace-nowrap ${
            published
              ? 'text-[#06B6D4] dark:text-[#22D3EE]'
              : 'text-slate-400 dark:text-purple-300/65'
          }`}
        >
          {published ? 'STEP-BY-STEP' : 'DRAFT ENTRY'}
        </span>
      </div>
    </article>
  );
}
