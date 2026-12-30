"use client";

import * as m from "framer-motion/m";
import type { ReactNode } from "react";

/** Settles an image from slightly enlarged, once. The parent must clip overflow. */
export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ scale: 1.05 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
