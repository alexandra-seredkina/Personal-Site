import { getAlternateNames, getSiteName, sameAs, site } from "@/config/site";
import { absoluteUrl } from "./seo";

type JsonLd = Record<string, unknown>;

/** Serialises JSON-LD safely for embedding in a <script> tag (no `</script>` breakout). */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function personJsonLd(jobTitle: string, description: string, locale?: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: getSiteName(locale),
    alternateName: getAlternateNames(locale),
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle,
    description,
    worksFor: { "@type": "Organization", name: site.employer.name, url: site.employer.url },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    knowsAbout: [
      "Application security",
      "Penetration testing",
      "Web application security",
      "API security",
      "DevSecOps",
      "Threat modeling",
      "OSINT",
      "React",
      "Next.js",
    ],
    knowsLanguage: ["ru", "en", "de"],
    sameAs,
  };
}

export function websiteJsonLd(input: {
  locale: string;
  url: string;
  description: string;
  navigation: readonly { name: string; url: string }[];
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: input.url,
        name: getSiteName(input.locale),
        alternateName: ["seredkina.dev", ...getAlternateNames(input.locale)],
        description: input.description,
        inLanguage: input.locale,
        publisher: { "@id": `${site.url}/#person` },
      },
      ...input.navigation.map((item, index) => ({
        "@type": "SiteNavigationElement",
        position: index + 1,
        name: item.name,
        url: item.url,
      })),
    ],
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; url: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  locale: string;
  /** Absolute image URL; the shared site image by default. */
  image?: string;
  keywords?: readonly string[];
  readingMinutes?: number;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: input.url,
    mainEntityOfPage: input.url,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: input.locale,
    image: input.image ?? absoluteUrl("/opengraph-image"),
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords.join(", ") } : {}),
    ...(input.readingMinutes ? { timeRequired: `PT${input.readingMinutes}M` } : {}),
    author: {
      "@id": `${site.url}/#person`,
      "@type": "Person",
      name: getSiteName(input.locale),
      alternateName: getAlternateNames(input.locale),
      url: site.url,
      sameAs,
    },
    publisher: { "@id": `${site.url}/#person` },
  };
}
