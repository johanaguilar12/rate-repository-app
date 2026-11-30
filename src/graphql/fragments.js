import { gql } from '@apollo/client';

export const REPOSITORY_BASE_FIELDS = gql`
  fragment RepositoryBaseFields on Repository {
    id
    fullName
    description
    language
    forksCount
    stargazersCount
    ratingAverage
    reviewCount
    ownerAvatarUrl
  }
`;

export const REVIEW_BASE_FIELDS = gql`
  fragment ReviewBaseFields on Review {
    id
    text
    rating
    createdAt
    user {
      id
      username
    }
  }
`;
