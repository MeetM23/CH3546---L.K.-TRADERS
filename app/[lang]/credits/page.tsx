import type { Metadata } from "next";
import { photoCredits } from "@/lib/credits";
import { site } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    title: `${t.credits.title} | ${site.name}`,
    description: t.credits.text,
    alternates: { canonical: localePath(locale, "/credits") },
    robots: { index: false, follow: true },
  };
}

export default async function CreditsPage() {
  const { t } = await getI18n();

  return (
    <>
      <section className="wrap pt-18 lg:pt-22">
        <h1 className="h1 pt-8 text-forest lg:pt-14">{t.credits.title}</h1>
        <p className="lead mt-6 max-w-2xl">{t.credits.text}</p>
      </section>
      <ul className="wrap py-14 lg:py-20">
        {photoCredits.map((photo) => (
          <li key={photo.source} className="border-t border-line py-5 last:border-b">
            <a href={photo.source} lang="en" className="font-medium text-forest underline underline-offset-4">
              {photo.title}
            </a>
            <p className="mt-1">
              {photo.author && `${t.credits.photoBy}: ${photo.author}. `}
              {t.credits.licence}:{" "}
              <a href={photo.licenceUrl} className="underline underline-offset-4">
                {photo.licence}
              </a>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
