import { GITHUB_USERNAME } from "@/constants/global";

export const featuredProjectsQuery = `{
  user(login: "${GITHUB_USERNAME}") {
    repositories(first: 100, orderBy: {field: STARGAZERS, direction: DESC}) {
      nodes {
        name
        stargazerCount
        forkCount
        url
        homepageUrl
        defaultBranchRef {
          target {
            ... on Commit {
              history {
                totalCount
              }
            }
          }
        }
      }
    }
  }
}`;
