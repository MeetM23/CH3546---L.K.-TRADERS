"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface EnquiryBarProps {
  whatsapp: { href: string; label: string; description: string };
  call: { href: string; label: string };
}

/**
 * Phones only. Keeps WhatsApp and calling within reach of the thumb after the
 * first screen, and steps aside while a form field is being filled in.
 */
export function EnquiryBar({ whatsapp, call }: EnquiryBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    const onFocus = () => setTyping(!!document.activeElement?.matches("input, select, textarea"));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onFocus);
    };
  }, []);

  const visible = scrolled && !typing;

  return (
    <div
      data-enquiry-bar
      className={`fixed inset-x-0 bottom-0 z-30 flex bg-deep pb-[env(safe-area-inset-bottom)] text-ivory transition-[transform,visibility] duration-300 md:hidden ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
    >
      <a
        href={whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp.description}
        className="flex min-h-14 grow items-center justify-center gap-3 px-4 font-medium"
      >
        <WhatsAppIcon className="size-5 text-gold" />
        {whatsapp.label}
      </a>
      <a
        href={call.href}
        aria-label={call.label}
        className="grid min-h-14 w-18 shrink-0 place-items-center border-l border-ivory/20"
      >
        <Phone aria-hidden="true" strokeWidth={1.75} className="size-5 text-gold" />
      </a>
    </div>
  );
}
