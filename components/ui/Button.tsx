import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  green: "bg-forest text-ivory hover:bg-deep",
  gold: "bg-gold text-deep hover:bg-ivory",
  outline: "border border-forest text-forest hover:bg-forest hover:text-ivory",
  /** A second action that should not compete with a green button beside it. */
  quiet: "border border-forest/30 text-forest hover:border-forest hover:bg-forest/6",
  outlineLight: "border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-deep",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonClass(variant: ButtonVariant, className = ""): string {
  return `inline-flex min-h-13 items-center justify-center gap-3 px-6 py-3 text-center leading-snug font-medium lang-ta:text-[0.9375rem] transition-colors duration-200 ${variants[variant]} ${className}`;
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

/** Internal routes use next/link. Phone, email and same-page links use a plain anchor. */
export function ButtonLink({ href, children, variant = "green", className }: ButtonLinkProps) {
  const classes = buttonClass(variant, className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
