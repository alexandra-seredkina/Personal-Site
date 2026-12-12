import type { Metadata } from "next";
import { getSiteName, site } from "@/config/site";
import { type Locale, routing } from "@/i18n/routing";

/**
 * Shared social image (`app/opengraph-image.tsx`). Listed explicitly because metadata merges
 * shallowly: a page-level `openGraph` object would otherwise drop the inherited image.
 */
function defaultOgImage(locale: Locale) {
  return { url: "/opengraph-image", width: 1200, height: 630, alt: getSiteName(locale) };
}

/** Open Graph expects `language_TERRITORY`. */
const ogLocales: Record<Locale, string> = { en: "en_US", ru: "ru_RU", de: "de_DE" };

/** Public path for a locale with the `as-needed` prefix strategy (`/` for the default locale). */
export function localizedPath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, `${site.url}/`).toString();
}

/** hreflang alternates for the given locales (all by default) plus `x-default`. */
export function languageAlternates(
  path = "/",
  locales: readonly Locale[] = routing.locales,
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = absoluteUrl(localizedPath(locale, path));
  }
  languages["x-default"] = absoluteUrl(localizedPath(routing.defaultLocale, path));
  return languages;
}

type PageMetadataInput = {
  locale: Locale;
  path: string;
  title?: string;
  description: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  tags?: readonly string[];
  keywords?: readonly string[];
  /** Locales the page exists in; defaults to all. */
  locales?: readonly Locale[];
  /** Locale whose URL is canonical — differs from `locale` for untranslated fallbacks. */
  canonicalLocale?: Locale;
  /** Social image for this page; the shared site image by default. */
  image?: { url: string; width: number; height: number; alt: string };
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  publishedTime,
  tags,
  keywords,
  locales = routing.locales,
  canonicalLocale = locale,
  image,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(localizedPath(canonicalLocale, path));
  const authorName = getSiteName(locale);
  const socialImage = image ?? defaultOgImage(locale);
  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords && keywords.length > 0 ? { keywords: [...keywords] } : {}),
    alternates: { canonical: url, languages: languageAlternates(path, locales) },
    openGraph: {
      type,
      url,
      siteName: authorName,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((other) => ogLocales[other]),
      description,
      images: [socialImage],
      ...(title ? { title } : {}),
      ...(publishedTime ? { publishedTime } : {}),
      ...(type === "article"
        ? {
            authors: [authorName],
            ...(tags && tags.length > 0 ? { tags: [...tags] } : {}),
          }
        : {}),
      ...(type === "profile"
        ? {
            firstName: site.firstNames[locale],
            lastName: site.lastNames[locale],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(title ? { title } : {}),
      description,
      images: [socialImage.url],
    },
  };
}
