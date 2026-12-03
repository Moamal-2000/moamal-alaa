import { GITHUB_USERNAME } from "@/constants/global";

export const contributionsQuery = `{
  user(login: "${GITHUB_USERNAME}") {
    pullRequests(first: 100, states: MERGED, orderBy: {field: CREATED_AT, direction: DESC}) {
      nodes {
        title
        url
        mergedAt
        comments {
          totalCount
        }

        repository {
          name
          url
          stargazerCount
          forkCount

          defaultBranchRef {
            target {
              ... on Commit {
                history {
                  totalCount
                }
              }
            }
          }

          owner {
            login
            url
          }
        }

        commits(first: 20) {
          nodes {
            commit {
              message
              committedDate
              url
            }
          }
        }
      }
    }
  }
}`;
