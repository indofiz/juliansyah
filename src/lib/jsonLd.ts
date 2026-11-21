import type { LocalContent } from "@/content/locale";
import type { Project } from "@/content/types";
import { defaultLocale, localHref, locales } from "@/lib/locales";

const personId = (site: LocalContent["site"]) => `${site.url}/#person`;

/**
 * The homepage graph: the site (Google reads its name for the site name in
 * results), the page as a profile page, and the person it's about.
 */
export function homeJsonLd({ site, socials, about, locale }: LocalContent) {
  const url = locale === defaultLocale ? site.url : site.url + localHref("/", locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: new URL(site.url).hostname,
        url: site.url,
        inLanguage: locales.map((l) => l.id),
        publisher: { "@id": personId(site) },
      },
      {
        "@type": "ProfilePage",
        "@id": `${url}#page`,
        url,
        name: `${site.name} · ${site.title}`,
        inLanguage: locale,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": personId(site) },
      },
      {
        "@type": "Person",
        "@id": personId(site),
        name: site.name,
        url: site.url,
        image: site.url + about.photo.src,
        email: `mailto:${site.email}`,
        jobTitle: site.role,
        description: site.description,
        address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "ID" },
        knowsLanguage: locales.map((l) => l.id),
        sameAs: socials.filter((s) => /^https?:/.test(s.href)).map((s) => s.href),
        knowsAbout: ["Flutter", "Dart", "React", "Next.js", "TypeScript", "UI/UX design", "Figma", "Design systems"],
      },
    ],
  };
}

/** schema.org CreativeWork for a case study page. */
export function caseStudyJsonLd(p: Project, { site, locale }: LocalContent) {
  const url = site.url + localHref(`/work/${p.slug}`, locale);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    headline: p.title,
    description: p.summary,
    inLanguage: locale,
    url,
    image: `${url}/opengraph-image`,
    dateCreated: p.year,
    keywords: p.platforms.join(", "),
    creator: { "@type": "Person", "@id": personId(site), name: site.name, url: site.url },
    sourceOrganization: { "@type": "Organization", name: p.client },
    // The live app itself. No aggregateRating: Google's review-snippet rules
    // don't allow ratings taken from another site (the stores).
    ...(p.stores && {
      about: {
        "@type": "MobileApplication",
        name: p.stores.name,
        operatingSystem: [p.stores.googlePlay && "Android", p.stores.appStore && "iOS"].filter(Boolean).join(", "),
        applicationCategory: "BusinessApplication",
        sameAs: [p.stores.appStore, p.stores.googlePlay].filter(Boolean),
      },
    }),
  };
}

/** Breadcrumbs for a case study: Home › project. Google shows them in place of the URL. */
export function caseStudyBreadcrumbJsonLd(p: Project, { site, locale }: LocalContent) {
  const home = locale === defaultLocale ? site.url : site.url + localHref("/", locale);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: home },
      { "@type": "ListItem", position: 2, name: p.name, item: site.url + localHref(`/work/${p.slug}`, locale) },
    ],
  };
}

/** Serialises JSON-LD for a <script> tag, escaping "<" so content can't close the tag. */
export const jsonLdHtml = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
