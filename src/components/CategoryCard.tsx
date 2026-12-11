import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TutorialCategory } from '../content/categories';
import { getTutorialsByCategory } from '../content/tutorials';
import { CategoryIcon } from './CategoryIcon';

interface CategoryCardProps {
  category: TutorialCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const publishedCount = getTutorialsByCategory(category.slug, { includeDrafts: false }).length;
  const totalCount = getTutorialsByCategory(category.slug, { includeDrafts: true }).length;
  const draftCount = totalCount - publishedCount;

  const statusText =
    publishedCount > 0
      ? `${publishedCount} published ${publishedCount === 1 ? 'guide' : 'guides'}`
      : draftCount > 0
      ? `${draftCount} ${draftCount === 1 ? 'draft' : 'drafts'} scheduled`
      : 'Expandable topic hub';

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col justify-between rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/45 p-5 sm:p-6 rsb-card-shadow transition-transform duration-150 hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-[#FAF5FF] dark:bg-purple-950/75 text-[#6D28D9] dark:text-purple-300 inline-flex items-center justify-center shrink-0 group-hover:text-[#EC4899] transition-colors">
            <CategoryIcon name={category.icon} size={20} />
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-purple-200/70">
            {category.platform}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#1E1038] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] transition-colors">
          {category.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-purple-100/75 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-purple-100/80 dark:border-purple-800/45 flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-slate-500 dark:text-purple-200/70 tabular-nums">
          {statusText}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#6D28D9] dark:text-purple-300 group-hover:text-[#EC4899] whitespace-nowrap">
          <span>Explore</span>
          <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
