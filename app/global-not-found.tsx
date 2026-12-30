import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { fontVariables } from "@/lib/fonts";
import { localePath, locales } from "@/lib/i18n";
import { dictionaries } from "@/lib/translations";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | LK TRADERS", robots: { index: false } };

/** Unknown URLs have no locale, so this page speaks both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="font-sans antialiased">
        <main className="flex min-h-svh flex-col bg-deep text-ivory">
          <div className="wrap py-6">
            <Logo className="h-11" />
          </div>
          <div className="wrap my-auto grid gap-12 py-12 md:grid-cols-2">
            {locales.map((locale, index) => {
              const copy = dictionaries[locale].notFound;
              const Heading = index === 0 ? "h1" : "h2";
              return (
                <div key={locale} lang={locale}>
                  <Heading className="h2">{copy.title}</Heading>
                  <p className="lead mt-4 mb-8 text-ivory/85">{copy.text}</p>
                  <ButtonLink href={localePath(locale, "/")} variant={index === 0 ? "gold" : "outlineLight"}>
                    {copy.home}
                  </ButtonLink>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
