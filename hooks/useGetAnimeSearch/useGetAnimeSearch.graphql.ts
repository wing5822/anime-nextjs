import { gql } from '@apollo/client';

export const GET_ANIME_SEARCH = gql`
  query GetAnimeSearch($page: Int, $perPage: Int, $search: String, $sort: [MediaSort]) {
    Page(page: $page, perPage: $perPage) {
      pageInfo {
        total
        currentPage
        lastPage
        hasNextPage
      }
      media(type: ANIME,search: $search, sort: $sort) {
        id
        title {
          english
          romaji
        }
        coverImage {
          large
          medium
        }
        genres
        averageScore
        episodes
        status
      }
    }
  }
`;
