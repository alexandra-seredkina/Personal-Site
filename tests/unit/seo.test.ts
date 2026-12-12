import { describe, expect, it } from "vitest";
import { getSiteName, site } from "@/config/site";
import { languageAlternates, localizedPath, pageMetadata } from "@/lib/seo";

describe("localizedPath", () => {
  it("omits the prefix for the default locale", () => {
    expect(localizedPath("en", "/")).toBe("/");
    expect(localizedPath("en", "/about")).toBe("/about");
  });

  it("prefixes other locales", () => {
    expect(localizedPath("ru", "/")).toBe("/ru");
    expect(localizedPath("de", "/blog/post/")).toBe("/de/blog/post");
  });
});

describe("languageAlternates", () => {
  it("lists every locale plus x-default", () => {
    expect(languageAlternates("/about")).toEqual({
      en: `${site.url}/about`,
      ru: `${site.url}/ru/about`,
      de: `${site.url}/de/about`,
      "x-default": `${site.url}/about`,
    });
  });
});

describe("pageMetadata", () => {
  it("sets a canonical URL for the requested locale", () => {
    const meta = pageMetadata({ locale: "de", path: "/blog", description: "d" });
    expect(meta.alternates?.canonical).toBe(`${site.url}/de/blog`);
  });

  it("includes keywords and article tags for blog posts", () => {
    const meta = pageMetadata({
      locale: "ru",
      path: "/blog/artex-ai-breach-wave",
      title: "ARTEX",
      description: "Desc",
      type: "article",
      publishedTime: "2026-12-11",
      tags: ["artex", "appsec"],
      keywords: ["ARTEX", "ИИ-взломы"],
    });
    expect(meta.keywords).toEqual(["ARTEX", "ИИ-взломы"]);
    expect(meta.openGraph).toMatchObject({
      type: "article",
      siteName: "Александра Серёдкина",
      authors: [getSiteName("ru")],
      tags: ["artex", "appsec"],
    });
  });

  it("uses the Latin author name for English and German locales", () => {
    const meta = pageMetadata({ locale: "en", path: "/", description: "Desc", type: "profile" });
    expect(meta.openGraph).toMatchObject({
      type: "profile",
      siteName: "Aleksandra Seredkina",
      firstName: "Aleksandra",
      lastName: "Seredkina",
    });
  });
});
