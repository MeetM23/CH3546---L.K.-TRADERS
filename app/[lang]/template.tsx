"use client";

import * as m from "framer-motion/m";
import { useEffect, type ReactNode } from "react";

let firstPageShown = false;

/** Short fade between pages. Skipped on the first load so it never delays the LCP. */
export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    firstPageShown = true;
  }, []);

  return (
    <m.div initial={firstPageShown ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      {children}
    </m.div>
  );
}
