import { useEffect, useState } from 'react';

const BOOKMARKS_KEY = 'rajsocialbox_info_bookmarks';

export function useBookmarks() {
  const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedSlugs));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarkedSlugs]);

  const toggleBookmark = (slug: string) => {
    setBookmarkedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const isBookmarked = (slug: string) => bookmarkedSlugs.includes(slug);

  return { bookmarkedSlugs, toggleBookmark, isBookmarked };
}
