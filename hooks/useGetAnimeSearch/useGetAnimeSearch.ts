import { useQuery } from '@apollo/client';

import { GET_ANIME_SEARCH } from './useGetAnimeSearch.graphql';
import { IGetAnimeSearchQueryResponse, IGetAnimeSearchQueryVariables } from './useGetAnimeSearch.interfaces';

export const useGetAnimeSearch = (variables?: IGetAnimeSearchQueryVariables) => {
  const { data, loading, error } = useQuery<IGetAnimeSearchQueryResponse, IGetAnimeSearchQueryVariables>(
    GET_ANIME_SEARCH,
    { variables: { page: 1, perPage: 20, ...variables } },
  );

  return { data, isLoading: loading, error };
};
