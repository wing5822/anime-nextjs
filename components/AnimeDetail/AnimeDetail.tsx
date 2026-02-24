import React from 'react';
import { cn } from '@/utils';
import { ScoreBadge } from '@/components/ScoreBadge';

import { IAnimeDetailProps } from './AnimeDetail.interfaces';



function formatStatus(status: string): string {
  return status.replace(/_/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
}

export function AnimeDetail({ anime }: IAnimeDetailProps) {
  const title = anime.title.english || anime.title.romaji;
  const studio = anime.studios.nodes[0]?.name;

  return (
    <div>
      {anime.bannerImage && (
        <div className="w-full h-48 md:h-64 overflow-hidden">
          <img
            src={anime.bannerImage}
            alt={`banners image for anime: ${anime.title.english || anime.title.romaji || 'Unknown'}`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            <img
              src={anime.coverImage.extraLarge || anime.coverImage.large}
              alt={`cover image for ${anime.title.english || anime.title.romaji || 'Unknown'}`}
              className={cn(
                'w-48 rounded-lg shadow-lg',
                anime.bannerImage && '-mt-20 relative z-10',
              )}
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-gray-900">
                {title}
              </h1>
              <button 
                aria-label={"Add to favorites, remove from favorites, or other list actions for " + title}
                className="p-2 rounded-full hover:bg-gray-100">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {anime.title.native && (
              <div className="text-lg text-gray-500 mb-4">
                {anime.title.native}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-4">
              {anime.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                >
                  {genre}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-gray-950 text-sm">Score</span>
                <div className="mt-1">
                  <ScoreBadge score={anime.averageScore} />
                </div>
              </div>

              <div>
                <span className="text-gray-950 text-sm">Format</span>
                <div className="text-gray-900 mt-1">{anime.format || 'N/A'}</div>
              </div>

              <div>
                <span className="text-gray-950 text-sm">Episodes</span>
                <div className="text-gray-900 mt-1">{anime.episodes || 'N/A'}</div>
              </div>

              <div>
                <span className="text-gray-950 text-sm">Duration</span>
                <div className="text-gray-900 mt-1">
                  {anime.duration ? `${anime.duration} min` : 'N/A'}
                </div>
              </div>

              <div>
                <span className="text-gray-950 text-sm">Status</span>
                <div className="text-gray-900 mt-1">{formatStatus(anime.status)}</div>
              </div>

              <div>
                <span className="text-gray-950 text-sm">Season</span>
                <div className="text-gray-900 mt-1">
                  {anime.season && anime.seasonYear
                    ? `${anime.season} ${anime.seasonYear}`
                    : 'N/A'}
                </div>
              </div>

              {studio && (
                <div>
                  <span className="text-gray-950 text-sm">Studio</span>
                  <div className="text-gray-900 mt-1">{studio}</div>
                </div>
              )}

              <div>
                <span className="text-gray-950 text-sm">Popularity</span>
                <div className="text-gray-900 mt-1">
                  {anime.popularity?.toLocaleString() || 'N/A'}
                </div>
              </div>
            </div>

            {anime.description && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Synopsis</h2>
                <div className="text-gray-700 leading-relaxed">
                  {anime.description}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
