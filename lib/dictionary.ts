import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";
import { dictionaries, type Dictionary } from "./translations";

/** Current locale and its copy. Server Components only. */
export async function getI18n(): Promise<{ locale: Locale; t: Dictionary }> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return { locale, t: dictionaries[locale] };
}
