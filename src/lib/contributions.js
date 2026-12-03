import {
  CONTRIBUTIONS_CACHE_TAG,
  CONTRIBUTIONS_DESCRIPTIONS,
  FEATURED_CONTRIBUTION_REPOS,
} from "@/constants/contributions";
import { GITHUB_USERNAME } from "@/constants/global";
import { contributionsQuery } from "@/graphql/contributionsQuery";
import { fetchGithubGraphQL } from "./github/client";

export function filterContributions(contributions) {
  return contributions.filter((contribution) => {
    const isAllowed = FEATURED_CONTRIBUTION_REPOS.includes(
      getRepoFullName(contribution),
    );
    const isMyRepo = contribution.url.includes(GITHUB_USERNAME);

    return isAllowed && !isMyRepo;
  });
}

export function groupContributionsByRepo(contributions) {
  return contributions.reduce((acc, contribution) => {
    const repoName = getRepoFullName(contribution);

    if (!acc[repoName]) {
      acc[repoName] = { repository: contribution.repository, prs: [] };
    }

    acc[repoName].prs.push(contribution);
    return acc;
  }, {});
}

export function enrichRepos(contributions) {
  return Object.values(contributions).map((repo) => {
    const repoWithSortedPrs = getSortedPullRequests(repo);

    const repoName = getRepoFullName(repoWithSortedPrs);
    const requiredData = CONTRIBUTIONS_DESCRIPTIONS.find(
      (item) => item.id === repoName,
    );

    if (!requiredData) {
      return repoWithSortedPrs;
    }

    const description =
      requiredData.description || repoWithSortedPrs.repository.description;
    return {
      ...repoWithSortedPrs,
      repository: { ...repoWithSortedPrs.repository, description },
    };
  });
}

export function sortReposByStars({ repos, sortDescending = true } = {}) {
  return repos.toSorted((a, b) => {
    const starsA = a?.repository?.stargazerCount ?? 0;
    const starsB = b?.repository?.stargazerCount ?? 0;
    return sortDescending ? starsB - starsA : starsA - starsB;
  });
}

export function getRepoFullName(data) {
  return `${data.repository.owner.login}/${data.repository.name}`;
}

export function getSortedPullRequests(repo) {
  return {
    ...repo,
    prs: repo.prs.toSorted(
      (a, b) => new Date(b.mergedAt) - new Date(a.mergedAt),
    ),
  };
}

export function getContributionData(contributions) {
  const filtered = filterContributions(contributions);
  const grouped = groupContributionsByRepo(filtered);
  const sortedByStarsDesc = sortReposByStars({ repos: enrichRepos(grouped) });
  return sortedByStarsDesc;
}

export async function fetchContributions() {
  const data = await fetchGithubGraphQL(contributionsQuery, {
    tags: [CONTRIBUTIONS_CACHE_TAG],
  });

  if (data === null) {
    return [];
  }

  return data.user.pullRequests.nodes;
}
