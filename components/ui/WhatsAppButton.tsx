import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/whatsapp";
import { buttonClass, type ButtonVariant } from "./Button";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppButtonProps {
  message: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  /** Overrides the visible text for screen readers, e.g. to name the product. */
  label?: string;
}

export function WhatsAppButton({ message, children, variant = "green", className, label }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={buttonClass(variant, className)}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}
