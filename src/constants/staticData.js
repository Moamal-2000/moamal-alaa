import { GITHUB_USERNAME } from "./global";

export const NAV_LINKS = [
  { title: "Home", href: "/", id: 0 },
  { title: "About", id: 1 },
  { title: "Contributions", id: 2 },
  { title: "Projects", id: 3 },
  { title: "Contact", id: 4 },
];

export const SOCIAL_MEDIA = [
  {
    media: "GitHub",
    iconName: "github",
    url: `https://github.com/${GITHUB_USERNAME}`,
    id: 1,
  },
  {
    media: "LinkedIn",
    iconName: "linkedin",
    url: "https://www.linkedin.com/in/moamal-alaa",
    id: 2,
  },
  {
    media: "CodePen",
    iconName: "codepen",
    url: "https://codepen.io/moamal-2000",
    id: 3,
  },
  {
    media: "Codewars",
    iconName: "codewars",
    url: "https://www.codewars.com/users/Moamal-2000",
    id: 4,
  },
  {
    media: "Twitter",
    iconName: "twitter",
    url: "https://x.com/MoamalAlaa7",
    id: 5,
  },
];
