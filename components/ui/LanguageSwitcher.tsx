"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localePath, locales, stripLocale, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { en: "EN", ta: "தமிழ்" };

function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Switches language while staying on the same page, and remembers the choice. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const path = stripLocale(usePathname());

  return (
    <div role="group" aria-label={label} className="flex items-center text-[0.9375rem] font-medium">
      {locales.map((code, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && <span aria-hidden="true" className="h-3.5 w-px bg-current opacity-40" />}
          {/* A full page load, so <html lang> and the cookie redirect are always in step. */}
          <a
            href={localePath(code, path)}
            hrefLang={code}
            lang={code}
            aria-current={code === locale ? "true" : undefined}
            onClick={() => remember(code)}
            className={`grid min-h-11 place-items-center px-2.5 transition-opacity ${
              code === locale ? "underline decoration-gold decoration-2 underline-offset-6" : "opacity-75 hover:opacity-100"
            }`}
          >
            {names[code]}
          </a>
        </span>
      ))}
    </div>
  );
}
