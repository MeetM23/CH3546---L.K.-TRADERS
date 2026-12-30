import type { Metadata, Viewport } from "next";
import { EnquiryBar } from "@/components/layout/EnquiryBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { routes, site } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { fontVariables } from "@/lib/fonts";
import { localePath, locales } from "@/lib/i18n";
import { businessJsonLd } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#102e20" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getI18n();
  const nav = (key: keyof typeof routes) => ({ href: localePath(locale, routes[key]), label: t.nav[key] });
  const jsonLd = JSON.stringify(await businessJsonLd()).replace(/</g, "\\u003c");

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={fontVariables}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{"[data-reveal]{transform:none!important}"}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        <a
          href="#main"
          className="fixed top-2 left-2 z-50 -translate-y-20 bg-white px-4 py-3 font-medium text-forest focus:translate-y-0"
        >
          {t.common.skipToContent}
        </a>
        <MotionProvider>
          <Header
            locale={locale}
            home={nav("home")}
            items={[nav("products"), nav("wholesale"), nav("about"), nav("contact")]}
            labels={{
              navigation: t.common.mainNavigation,
              language: t.common.language,
              openMenu: t.common.openMenu,
              closeMenu: t.common.closeMenu,
            }}
          />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <EnquiryBar
            whatsapp={{
              href: whatsappUrl(t.whatsapp.general),
              label: t.common.enquire,
              description: `${t.common.enquire} (WhatsApp, ${t.common.opensNewTab})`,
            }}
            call={{ href: site.phoneHref, label: t.common.call }}
          />
        </MotionProvider>
      </body>
    </html>
  );
}
