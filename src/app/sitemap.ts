import type { MetadataRoute } from "next";
import { contentFor } from "@/content/locale";
import { defaultLocale, languageAlternates, locales } from "@/lib/locales";
import { publishedProjects } from "@/lib/projects";

/**
 * Every page in every language, each listing its other-language versions.
 * Dates are written by hand in site.ts (site.updated, project.updated):
 * Google only trusts lastmod when it matches real content changes, and
 * `new Date()` would make the sitemap dynamic under Cache Components.
 * No priority/changefreq: Google ignores both.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const { site, projects } = contentFor(defaultLocale);
  const abs = (path: string) => (path === "/" ? site.url : site.url + path);
  const page = (path: string, lastModified: string) => {
    const languages = Object.fromEntries(Object.entries(languageAlternates(path)).map(([k, v]) => [k, abs(v)]));
    return locales.map((l) => ({ url: languages[l.id], lastModified, alternates: { languages } }));
  };
  return [
    ...page("/", site.updated),
    // Placeholder (dummy) projects are left out until they're real.
    ...publishedProjects(projects).flatMap((p) => page(`/work/${p.slug}`, p.updated ?? site.updated)),
  ];
}
