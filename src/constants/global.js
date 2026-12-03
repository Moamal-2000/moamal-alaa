export const GITHUB_USERNAME = "Moamal-2000";
export const GITHUB_API = "https://api.github.com";
export const MY_REPOS_URL = `${GITHUB_API}/users/${GITHUB_USERNAME}/repos?per_page=100`;

export const SCROLL_THRESHOLD = 50;
export const DEBOUNCE_DELAY = 50;
export const IS_PRODUCTION = process.env.NODE_ENV === "production";
export const IS_SERVER = typeof window === "undefined";
export const MEDIUM_SCREEN_WIDTH = 992;
export const STATS_FALLBACK = "N/A";
