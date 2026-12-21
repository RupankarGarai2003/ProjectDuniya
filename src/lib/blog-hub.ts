import { siteConfig } from "@/lib/site";

/**
 * Connection layer between www.projectduniya.com (this Next.js app) and
 * blogs.projectduniya.com (the WordPress blog hub).
 *
 * - Every link to the blog goes through blogLink() so UTM tags are consistent
 *   and the host can be changed in ONE place (siteConfig.blogUrl).
 * - Category slugs below match the live WordPress categories.
 */

export type BlogCategoryKey =
  | "project-ideas"
  | "final-year-projects"
  | "ai-machine-learning"
  | "programming"
  | "tutorials"
  | "technology-news"
  | "career-guides"
  | "research-reports"
  | "coding-development"
  | "website-design-development"
  | "software-development"
  | "programming-help-debugging"
  | "data-analysis-visualization"
  | "microsoft-excel"
  | "research-paper"
  | "thesis-writing"
  | "essay-report-writing"
  | "academic-research-paper-formatting"
  | "plagiarism-checking"
  | "academic-resume-writing"
  | "job-internship-application-assistance"
  | "online-tutoring-sessions"
  | "study-guide-creation"
  | "note-taking-organizing"
  | "presentation-design";

/** Link into the blog hub. `path` is "" (home), or "/category/<slug>/", etc. */
export function blogLink(path = "", campaign = "main_site"): string {
  const clean = path ? (path.startsWith("/") ? path : `/${path}`) : "/";
  // WordPress here uses the /index.php/ permalink prefix for categories and posts.
  const wpPath = clean === "/" || clean.startsWith("/index.php") ? clean : `/index.php${clean}`;
  const qs = `utm_source=projectduniya.com&utm_medium=site&utm_campaign=${encodeURIComponent(campaign)}`;
  return `${siteConfig.blogUrl}${wpPath}${wpPath.includes("?") ? "&" : "?"}${qs}`;
}

export function blogCategoryLink(key: BlogCategoryKey, campaign = "main_site"): string {
  return blogLink(`/category/${key}/`, campaign);
}

/** Top-level blog topics shown in the nav/footer/blog bridge. */
export const blogTopics: { label: string; key: BlogCategoryKey }[] = [
  { label: "Project Ideas", key: "project-ideas" },
  { label: "Final Year Projects", key: "final-year-projects" },
  { label: "AI & Machine Learning", key: "ai-machine-learning" },
  { label: "Programming", key: "programming" },
  { label: "Career Guides", key: "career-guides" },
  { label: "Research & Reports", key: "research-reports" },
];

/** Which blog category best supports each main-site service page. */
export const serviceBlogMap: Record<string, { label: string; key: BlogCategoryKey }[]> = {
  "final-year-academic-projects": [
    { label: "Final Year Project guides", key: "final-year-projects" },
    { label: "Project Ideas", key: "project-ideas" },
  ],
  "website-development-projects": [
    { label: "Website Design & Development articles", key: "website-design-development" },
    { label: "Programming tutorials", key: "programming" },
  ],
  "software-development-projects": [
    { label: "Software Development articles", key: "software-development" },
    { label: "Coding & Development", key: "coding-development" },
  ],
  "data-analysis-ai-projects": [
    { label: "AI & Machine Learning", key: "ai-machine-learning" },
    { label: "Data Analysis & Visualization", key: "data-analysis-visualization" },
    { label: "Microsoft Excel tips", key: "microsoft-excel" },
  ],
  "programming-debugging-projects": [
    { label: "Programming Help & Debugging", key: "programming-help-debugging" },
    { label: "Programming tutorials", key: "programming" },
  ],
  "research-paper-thesis-projects": [
    { label: "Research Paper guides", key: "research-paper" },
    { label: "Thesis Writing", key: "thesis-writing" },
    { label: "Paper Formatting", key: "academic-research-paper-formatting" },
  ],
  "presentation-viva-projects": [
    { label: "Presentation Design", key: "presentation-design" },
    { label: "Study Guides", key: "study-guide-creation" },
  ],
  "internship-mini-projects": [
    { label: "Career Guides", key: "career-guides" },
    { label: "Internship Application tips", key: "job-internship-application-assistance" },
  ],
};
