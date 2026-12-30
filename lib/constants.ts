/**
 * Company details used across the site. Edit here, not in components.
 *
 * Fields set to `null` have not been supplied by LK TRADERS yet. The site leaves
 * them out, and shows them on the contact page and in the SEO data once they are set.
 */
interface SiteConfig {
  name: string;
  /** Production origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL when deploying. */
  url: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  /** e.g. { en: "12 Example Street, City 600001", ta: "..." } */
  address: { en: string; ta: string } | null;
  /** The src="..." value from Google Maps > Share > Embed a map. */
  googleMapsEmbedUrl: string | null;
}

export const site: SiteConfig = {
  name: "LK TRADERS",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),
  email: "lktraders1986@gmail.com",
  phoneDisplay: "+91 73974 25973",
  phoneHref: "tel:+917397425973",
  whatsappNumber: "917397425973",
  address: null,
  googleMapsEmbedUrl: null,
};

export const routes = {
  home: "/",
  about: "/about",
  products: "/products",
  wholesale: "/wholesale",
  contact: "/contact",
} as const;

export type RouteKey = keyof typeof routes;
export const routeKeys = Object.keys(routes) as RouteKey[];

export const productIds = ["regular", "broken", "black"] as const;
export type ProductId = (typeof productIds)[number];
