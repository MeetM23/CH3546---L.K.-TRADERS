import type { MetadataRoute } from "next";
import { routeKeys, routes, site } from "@/lib/constants";
import { localePath, locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: (typeof locales)[number], path: string) =>
    new URL(localePath(locale, path), site.url).toString();

  return routeKeys.flatMap((key) =>
    locales.map((locale) => ({
      url: url(locale, routes[key]),
      alternates: { languages: { en: url("en", routes[key]), ta: url("ta", routes[key]) } },
    })),
  );
}
