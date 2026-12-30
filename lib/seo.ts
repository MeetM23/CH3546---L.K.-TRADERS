import type { Metadata } from "next";
import { routes, site, type RouteKey } from "./constants";
import { getI18n } from "./dictionary";
import { localePath } from "./i18n";

export async function pageMetadata(key: RouteKey): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const { title, description } = t.meta[key];
  const path = routes[key];
  const canonical = localePath(locale, path);
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { en: localePath("en", path), ta: localePath("ta", path), "x-default": path },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: canonical,
      locale: locale === "ta" ? "ta_IN" : "en_IN",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

/**
 * Structured data. Published as an Organization until the business address is
 * supplied in constants.ts, then as a LocalBusiness that includes it.
 */
export async function businessJsonLd() {
  const { locale, t } = await getI18n();
  return {
    "@context": "https://schema.org",
    "@type": site.address ? "LocalBusiness" : "Organization",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    description: t.meta.home.description,
    email: site.email,
    telephone: "+917397425973",
    image: `${site.url}/og.jpg`,
    logo: `${site.url}/brand/favicon-512.png`,
    ...(site.address ? { address: site.address[locale] } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: "+917397425973",
      email: site.email,
      availableLanguage: ["en", "ta"],
    },
    makesOffer: Object.values(t.products).map((product) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: product.name, description: product.description },
    })),
  };
}
