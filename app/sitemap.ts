import type { MetadataRoute } from "next";

import { siteConfig } from "../config/site";
import { getLocalizedPath, locales } from "../dictionaries/i18n";
import { getAllBlogSlugs } from "../sanity/fetch";

function fullUrl(path: string) {
  return `${siteConfig.url}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogSlugs = await getAllBlogSlugs();

  const localizedPages = locales.flatMap((locale) => [
    {
      url: fullUrl(getLocalizedPath(locale)),
      changeFrequency: "weekly" as const,
      priority: locale === "tr" ? 1 : 0.95,
    },
    {
      url: fullUrl(getLocalizedPath(locale, "/blog")),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
  ]);

  const blogUrls = blogSlugs.map(({ language, slug }) => ({
    url: fullUrl(getLocalizedPath(language, `/blog/${slug}`)),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...localizedPages, ...blogUrls];
}
