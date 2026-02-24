'use client';
import { useGetAnimeSearch } from '@/hooks/useGetAnimeSearch';
import { AnimeGrid } from '@/components/AnimeGrid';
import { useSearchParams } from 'next/dist/client/components/navigation';
import SearchBar from '@/components/SearchBar/SearchBar';
import { SortMode, DEFAULT_SORT } from '@/constants/sort';

export default function HomePage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q')?.trim() || '';
  const sortMode = (searchParams.get('sort') as SortMode) || DEFAULT_SORT;

  const { loading, error, data } = useGetAnimeSearch({
    page: 1,
    perPage: 12,
    search: searchQuery || undefined,
    sort: [ sortMode as SortMode || DEFAULT_SORT],  // Ensure it's typed correctly
  });
  const anime = data?.Page?.media ?? [];

  if (!searchQuery) {
    return (
      <>
      <div className="max-w-12xl mx-auto px-6 pt-6 pb-0 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Search Anime</h1>
        <SearchBar className="justify-center mb-12" />
      </div>
       <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="text-3xl font-bold text-gray-900 mb-8">
          Trending Anime
        </div>
        <AnimeGrid anime={anime} />
      </div>
      </>
    );
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Searching "{searchQuery}"...</h1>
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Search: "{searchQuery}"</h1>
        <div className="text-red-600 bg-red-50 p-4 rounded-lg">Error: {error.message}</div>
      </div>
    );
  }

  return (
    <>
     <div className="max-w-12xl mx-auto px-6 pt-6 pb-0 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Search Anime</h1>
        <SearchBar className="justify-center mb-12" />
      </div>
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="text-3xl font-bold text-gray-900 mb-8">
        Anime Search Results for "{searchQuery}"
      </div>
      <AnimeGrid anime={anime} />
    </div>
    </>
  );
}
