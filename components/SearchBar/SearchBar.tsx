'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useRef, FormEvent } from 'react';


import { ISearchBarProps } from './SearchBar.interfaces';

const SORT_OPTIONS = [
  { value: 'SEARCH_MATCH', label: 'Best Match (Relevance)' },
  { value: 'POPULARITY_DESC', label: 'Most Popular' },
  { value: 'SCORE_DESC', label: 'Highest Rated' },
  { value: 'TRENDING_DESC', label: 'Trending Now' },
  { value: 'UPDATED_AT_DESC', label: 'Recently Updated' },
  { value: 'ID_DESC', label: 'Newest (by ID)' },
  { value: 'TITLE_ROMAJI_DESC', label: 'Title A–Z (Romaji)' },
  { value: 'TITLE_ROMAJI', label: 'Title Z–A (Romaji)' },
] as const;

export default function SearchBar({
  className = '',
  placeholder = 'Search anime...',
}: ISearchBarProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  // Source of truth: the URL params
  const currentSearch = searchParams.get('q') || '';
  const currentSort = searchParams.get('sort') || 'SEARCH_MATCH';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = formData.get('q')?.toString().trim();
    const sort = formData.get('sort')?.toString();

    // Create new params based on current ones to preserve other filters
    const params = new URLSearchParams(searchParams.toString());
    
    if (q) params.set('q', q);
    else params.delete('q');
    
    if (sort) params.set('sort', sort);

    // Update the URL
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleClear = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('q');
    router.push(`${pathname}?${params.toString()}`);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 ${className}`}
    >
      <div className="relative flex-1 w-full sm:w-96">
        <input
          ref={inputRef}
          name="q"
          type="search"
          aria-label="search anime"
          // Use defaultValue so the input isn't "locked" by React state
          defaultValue={currentSearch}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2 rounded-lg bg-white/10 border border-black text-black"
        />

        {currentSearch && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {/* ... Clear Icon ... */}
            Clear
          </button>
        )}
      </div>

      <select
        name="sort"
        defaultValue={currentSort}
        className="px-4 py-2 rounded-lg bg-white/10 border border-black text-black"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="px-6 py-2 bg-black/80 text-white rounded-lg"
      >
        Search
      </button>
    </form>
  );
}
