'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

interface ProjectSearchProps {
  placeholder?: string;
}

/**
 * Search box that keeps its text in the URL (?query=...), so results can be shared,
 * bookmarked and reached with the back button. Updates are debounced by 300 ms.
 */
export default function ProjectSearch({ placeholder = 'Search projects…' }: ProjectSearchProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const urlQuery = searchParams.get('query') ?? '';
  const inputRef = useRef<HTMLInputElement>(null);
  const lastPushed = useRef(urlQuery);

  // Keep the box in sync when the URL changes without typing (back/forward buttons).
  useEffect(() => {
    if (inputRef.current && urlQuery !== lastPushed.current) {
      inputRef.current.value = urlQuery;
      lastPushed.current = urlQuery;
    }
  }, [urlQuery]);

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', '1'); // a new search always starts on the first page
    lastPushed.current = term.trim();
    if (term.trim()) {
      params.set('query', term.trim());
    } else {
      params.delete('query');
    }
    // push (not replace) adds a history entry, so the back button returns to the previous search
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, 300);

  return (
    <div className="mb-8">
      <label htmlFor="project-search" className="sr-only">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        placeholder={placeholder}
        ref={inputRef}
        defaultValue={urlQuery}
        onChange={(e) => handleSearch(e.target.value)}
        maxLength={100}
        className="w-full rounded-md border border-gray-300 px-4 py-2 text-base focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/30"
      />
    </div>
  );
}

/** Same-size placeholder shown while the search box waits for the URL's search params. */
export function ProjectSearchFallback() {
  return <div className="mb-8 h-[42px] w-full rounded-md border border-gray-200 bg-gray-50" />;
}
