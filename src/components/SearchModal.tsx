import { ArrowRight, BookOpen, FolderOpen, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TUTORIAL_CATEGORIES } from '../content/categories';
import { TUTORIAL_ARTICLES, isPublishableTutorial } from '../content/tutorials';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const { matchedTutorials, matchedCategories } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedTutorials: TUTORIAL_ARTICLES,
        matchedCategories: TUTORIAL_CATEGORIES.slice(0, 6),
      };
    }

    const tutorials = TUTORIAL_ARTICLES.filter((t) => {
      const haystack = [
        t.title,
        t.toolName,
        t.platform,
        t.shortDescription,
        t.categorySlug.replace(/-/g, ' '),
        ...t.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const categories = TUTORIAL_CATEGORIES.filter((c) => {
      const haystack = [c.name, c.shortName, c.platform, c.description, c.learningFocus]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return { matchedTutorials: tutorials, matchedCategories: categories.slice(0, 6) };
  }, [query]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    navigate(trimmed ? `/tutorials?q=${encodeURIComponent(trimmed)}` : '/tutorials');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#160D2B]/55 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search tutorials and topics"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100 dark:border-purple-800/60 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 border-b border-purple-100 dark:border-purple-800/60"
        >
          <Search size={20} className="text-[#EC4899] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by tool name, platform, topic, or keyword..."
            className="w-full bg-transparent text-base text-[#1E1038] dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-300/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 rounded-xl text-slate-500 hover:text-[#1E1038] dark:text-purple-200 dark:hover:text-white hover:bg-[#FAF5FF] dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#6D28D9] dark:text-purple-300">
                Tutorial Entries ({matchedTutorials.length})
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="text-xs font-semibold text-[#EC4899] hover:underline cursor-pointer"
              >
                Open full filter view
              </button>
            </div>

            {matchedTutorials.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-purple-200/70 py-3">
                No tutorial entries matched "{query}". Try searching for Instagram, YouTube, Caption, Hashtag, or Engagement Rate.
              </p>
            ) : (
              <div className="space-y-2">
                {matchedTutorials.map((tutorial) => {
                  const published = isPublishableTutorial(tutorial);
                  return (
                    <Link
                      key={tutorial.id}
                      to={`/tutorials/${tutorial.slug}`}
                      onClick={onClose}
                      className="flex items-center justify-between gap-4 p-3.5 rounded-2xl hover:bg-[#FAF5FF] dark:hover:bg-purple-900/35 border border-transparent hover:border-purple-100 dark:hover:border-purple-800/50 transition-colors group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="mt-0.5 w-9 h-9 rounded-xl bg-[#FAF5FF] dark:bg-purple-950/70 text-[#6D28D9] dark:text-purple-300 inline-flex items-center justify-center shrink-0">
                          <BookOpen size={17} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#1E1038] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#EC4899] truncate">
                            {tutorial.title}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-purple-200/75 mt-0.5">
                            <span>{tutorial.platform}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{tutorial.toolName}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{published ? 'Published' : 'Draft in Preparation'}</span>
                          </p>
                        </div>
                      </div>
                      <ArrowRight size={16} className="text-slate-400 group-hover:text-[#6D28D9] shrink-0" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {matchedCategories.length > 0 && (
            <div className="pt-4 border-t border-purple-100 dark:border-purple-800/60">
              <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#EC4899] mb-3">
                Matching Categories
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchedCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-[#FAF5FF] dark:hover:bg-purple-900/35 text-sm font-medium text-[#2E1A47] dark:text-purple-100 transition-colors"
                  >
                    <FolderOpen size={16} className="text-[#06B6D4] shrink-0" />
                    <span className="truncate">{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
