export const SORT_OPTIONS = [
  { value: 'SEARCH_MATCH', label: 'Best Match (Relevance)' },
  { value: 'POPULARITY_DESC', label: 'Most Popular' },
  { value: 'SCORE_DESC', label: 'Highest Rated' },
  { value: 'TRENDING_DESC', label: 'Trending Now' },
  { value: 'UPDATED_AT_DESC', label: 'Recently Updated' },
  { value: 'ID_DESC', label: 'Newest (by ID)' },
  { value: 'TITLE_ROMAJI_DESC', label: 'Title A–Z (Romaji)' },
  { value: 'TITLE_ROMAJI', label: 'Title Z–A (Romaji)' },
] as const;

export type SortMode = typeof SORT_OPTIONS[number]['value'];
export const DEFAULT_SORT: SortMode = 'TRENDING_DESC';