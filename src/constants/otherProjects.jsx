import { GITHUB_USERNAME } from "./global";

export const OTHER_PROJECTS_DATA = [
  {
    title: "Custom React Hooks Library",
    description:
      "A collection of reusable, documented React hooks with live previews and code highlighting.",
    year: "2024",
    liveUrl: "https://custom-hooks.moamalalaa.com",
    repoUrl: `https://github.com/${GITHUB_USERNAME}/custom-hooks`,
    technologies: ["React", "PWA", "JSZip", "syntax highlighter"],
    id: 2,
  },
  {
    title: "Aster Information",
    description: (
      <>
        A responsive website built for a{" "}
        <strong className="highlight">freelance client</strong>, featuring
        polished UI design, smooth animations, and cross-browser compatibility.
      </>
    ),
    year: "2024",
    liveUrl: "https://aster-information.moamalalaa.com",
    repoUrl: `https://github.com/${GITHUB_USERNAME}/aster-information`,
    technologies: ["React", "React Router Dom", "Sass"],
    id: 3,
  },
  {
    title: "CSS Arts Gallery",
    description:
      "A collection of CSS-based visual experiments exploring animations, shapes, and creative UI effects, with occasional JavaScript.",
    year: "2025",
    liveUrl: "https://css-arts-gallery.moamalalaa.com",
    repoUrl: `https://github.com/${GITHUB_USERNAME}/css-arts-gallery`,
    technologies: ["Next.js", "Sass"],
    id: 4,
  },
  {
    title: "Resume Builder",
    description: `Currently on temporary development pause, with a beta version available for preview.`,
    year: "2025",
    liveUrl: "https://resume-builder.moamalalaa.com",
    repoUrl: `https://github.com/${GITHUB_USERNAME}/resume-builder`,
    technologies: [
      "Next.js",
      "Sass",
      "Zustand",
      "HTML to PDF",
      "React Datepicker",
    ],
    id: 5,
  },
].reverse();
