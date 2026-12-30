import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-3 font-medium text-forest underline decoration-gold decoration-1 underline-offset-8 hover:decoration-2 ${className}`}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  );
}
