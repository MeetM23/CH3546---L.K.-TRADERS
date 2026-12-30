import { DM_Sans, DM_Serif_Display, Noto_Sans_Tamil } from "next/font/google";

const heading = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-heading", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Not preloaded: English pages only need it for the language switcher label.
const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  display: "swap",
  preload: false,
});

export const fontVariables = `${heading.variable} ${body.variable} ${tamil.variable}`;
