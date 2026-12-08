import type { Project } from "@/content/types";

export const getProject = (projects: Project[], slug: string): Project | undefined => projects.find((p) => p.slug === slug);

/** The project after this one, wrapping around, for the "Next project" link. */
export function nextProject(projects: Project[], slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/** The big cards on the homepage, in order: every flagship, else the first project. */
export function flagshipProjects(projects: Project[]): Project[] {
  const flagships = projects.filter((p) => p.flagship);
  return flagships.length ? flagships : projects.slice(0, 1);
}

/** Real (non-dummy) projects: the only ones in the sitemap and search results. */
export const publishedProjects = (projects: Project[]): Project[] => projects.filter((p) => !p.dummy);
