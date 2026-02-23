'use client';
import { useQuery } from "@apollo/client/react";
import { GET_ANIME_DETAIL, IGetAnimeDetailQueryResponse } from '@/hooks/useGetAnimeDetail';
import { AnimeDetail } from '@/components/AnimeDetail';

interface IAnimePageProps {
  params: {
    id: string;
  };
}

export default function AnimePage({ params }: IAnimePageProps) {
   const { loading, error, data } = useQuery<IGetAnimeDetailQueryResponse>(
      GET_ANIME_DETAIL,
      {
        variables: {
          id: parseInt(params.id, 10),
        },
      }
    );

    if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Anime Detail</h1>
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Anime Detail</h1>
        <div className="text-red-500">Error: {error?.message}</div>
      </div>
    );
  }

  if (!data?.Media) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-8 text-center">
        <div className="text-2xl text-gray-600">Anime not found</div>
      </div>
    );
  }

  return (
    <div>
      <AnimeDetail anime={data.Media} />
    </div>
  );
}
