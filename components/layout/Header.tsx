"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { stripLocale, type Locale } from "@/lib/i18n";
import { MobileMenu } from "./MobileMenu";

export interface NavItem {
  href: string;
  label: string;
}

interface HeaderProps {
  locale: Locale;
  home: NavItem;
  items: NavItem[];
  labels: { navigation: string; language: string; openMenu: string; closeMenu: string };
}

export function Header({ locale, home, items, labels }: HeaderProps) {
  const path = stripLocale(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButton.current?.focus();
  };

  const isCurrent = (href: string) => stripLocale(href) === path;
  // At the top of the homepage the logo sits on the photograph and, on wide
  // screens, the navigation sits on the ivory beside it.
  const overHero = path === "/" && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        overHero ? "border-transparent" : `bg-ivory ${scrolled ? "border-line" : "border-transparent"}`
      }`}
    >
      <div
        className={`wrap flex h-18 max-w-none items-center justify-between gap-2 lg:h-22 ${
          overHero ? "text-ivory lg:text-forest" : "text-forest"
        }`}
      >
        <Link href={home.href} aria-label={`LK TRADERS, ${home.label}`} className={`py-2 ${overHero ? "text-ivory" : ""}`}>
          <Logo className="h-7 min-[380px]:h-8 sm:h-10 lg:h-11" />
        </Link>

        <div className="flex items-center gap-1 sm:gap-3 xl:gap-6 2xl:gap-10">
          <nav aria-label={labels.navigation} className="hidden xl:block">
            <ul className="flex items-center gap-7 text-[0.9375rem] font-medium 2xl:gap-9">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className="block py-3 whitespace-nowrap decoration-gold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher locale={locale} label={labels.language} />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={labels.openMenu}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            className="-mr-2.5 grid size-11 place-items-center xl:hidden"
          >
            <Menu aria-hidden="true" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        items={[home, ...items]}
        isCurrent={isCurrent}
        label={labels.navigation}
        closeLabel={labels.closeMenu}
      />
    </header>
  );
}
