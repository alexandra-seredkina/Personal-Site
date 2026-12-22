import type { Locale } from "../i18n/routing";

/**
 * Single source of truth for identity, contacts and links.
 * Header, hero, footer, metadata and JSON-LD all read from here.
 */
export const site = {
  name: "Aleksandra Seredkina",
  names: {
    en: "Aleksandra Seredkina",
    ru: "Александра Серёдкина",
    de: "Aleksandra Seredkina",
  } satisfies Record<Locale, string>,
  firstNames: {
    en: "Aleksandra",
    ru: "Александра",
    de: "Aleksandra",
  } satisfies Record<Locale, string>,
  lastNames: {
    en: "Seredkina",
    ru: "Серёдкина",
    de: "Seredkina",
  } satisfies Record<Locale, string>,
  initials: "AS",
  /** Every spelling people search for across Latin and Cyrillic (including е/ё). */
  allNames: [
    "Aleksandra Seredkina",
    "Alexandra Seredkina",
    "Александра Серёдкина",
    "Александра Середкина",
  ],
  /** Other spellings people search for; helps search engines tie the profiles together. */
  alternateNames: ["Alexandra Seredkina", "Александра Серёдкина", "Александра Середкина"],
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://seredkina.dev").replace(/\/$/, ""),
  /** `SITE_NOINDEX=1` at build time: private preview that search engines must not index. */
  noindex: process.env.SITE_NOINDEX === "1",
  email: "itsec.seredkina@gmail.com",
  cv: { href: "/cv/Aleksandra_Seredkina_CV.pdf", fileName: "Aleksandra_Seredkina_CV.pdf" },
  location: { city: "Tbilisi", country: "Georgia", countryCode: "GE" },
  employer: { name: "DvG Project", url: "https://www.dvg-project.com" },
} as const;

export const socials = [
  {
    id: "github",
    label: "GitHub",
    handle: "alexandra-seredkina",
    href: "https://github.com/alexandra-seredkina",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "alexandra-seredkina",
    href: "https://www.linkedin.com/in/alexandra-seredkina",
  },
  {
    id: "tryhackme",
    label: "TryHackMe",
    handle: "Meowness",
    href: "https://tryhackme.com/p/Meowness",
  },
  { id: "telegram", label: "Telegram", handle: "@meownesss", href: "https://t.me/meownesss" },
] as const;

export const publishingProfiles = [
  {
    id: "youtube",
    label: "YouTube",
    handle: "@itsec.meowness",
    href: "https://www.youtube.com/@itsec.meowness",
  },
  {
    id: "medium",
    label: "Medium",
    handle: "@itsec.seredkina",
    href: "https://medium.com/@itsec.seredkina",
  },
  {
    id: "devto",
    label: "Dev.to",
    handle: "@meowness",
    href: "https://dev.to/meowness",
  },
  {
    id: "habr",
    label: "Habr",
    handle: "@meowness_itsec",
    href: "https://habr.com/ru/users/meowness_itsec/articles/",
  },
] as const;

export type Social = (typeof socials)[number];
export type PublishingProfile = (typeof publishingProfiles)[number];
export type SocialId = Social["id"] | PublishingProfile["id"];

export const sameAs = [...socials, ...publishingProfiles].map((profile) => profile.href);

export function getSiteName(locale?: string): string {
  if (locale && locale in site.names) {
    return site.names[locale as Locale];
  }
  return site.name;
}

export function getAlternateNames(locale?: string): string[] {
  const primary = getSiteName(locale);
  return site.allNames.filter((name) => name !== primary);
}
