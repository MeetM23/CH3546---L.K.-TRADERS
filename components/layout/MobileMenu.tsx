"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/lib/constants";
import type { NavItem } from "./Header";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  isCurrent: (href: string) => boolean;
  label: string;
  closeLabel: string;
}

export function MobileMenu({ open, onClose, items, isCurrent, label, closeLabel }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    panel.current?.querySelector("button")?.focus();
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // The drawer is hidden by CSS on desktop, so close it if the window grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 80rem)");
    desktop.addEventListener("change", onClose);
    return () => desktop.removeEventListener("change", onClose);
  }, [open, onClose]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") return onClose();
    if (event.key !== "Tab") return;
    const focusable = panel.current?.querySelectorAll<HTMLElement>("a, button");
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 xl:hidden" onKeyDown={onKeyDown}>
          <m.div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <m.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-deep text-ivory sm:w-[26rem]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-18 shrink-0 items-center justify-between px-[var(--gutter)]">
              <Logo className="h-9" />
              <button type="button" onClick={onClose} aria-label={closeLabel} className="-mr-2.5 grid size-11 place-items-center">
                <X aria-hidden="true" strokeWidth={1.75} />
              </button>
            </div>
            <nav aria-label={label} className="px-[var(--gutter)] py-4">
              <ul>
                {items.map((item) => (
                  <li key={item.href} className="border-b border-ivory/15">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                      className="h3 block py-4 aria-[current=page]:text-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-1 px-[var(--gutter)] py-6 ">
              <a href={site.phoneHref} className="block py-2">
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="block py-2 break-all">
                {site.email}
              </a>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
