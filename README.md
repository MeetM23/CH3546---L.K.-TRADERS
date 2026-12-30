# LK TRADERS website

Bilingual (English and Tamil) website for LK TRADERS. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Before going live

1. **Domain**: copy `.env.example` to `.env.local` (or set the variable in your host) and set `NEXT_PUBLIC_SITE_URL`. Without it, canonical links and the sitemap point to localhost.
2. **Business address**: set `address` in `lib/constants.ts`, in English and Tamil. It then appears on the contact page, in the footer and in the search engine data. Until then the site leaves it out.
3. **Google Map**: set `googleMapsEmbedUrl` in `lib/constants.ts`. In Google Maps choose Share, then Embed a map, and copy the `src` value.
4. **Photos**: the current ones are openly licensed stock images. Replace the files in `public/images`, keep the file names, and update `lib/credits.ts`.
5. **Tamil copy**: have a native speaker review `lib/translations.ts`.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, WhatsApp number, address, map | `lib/constants.ts` |
| Any text, in either language | `lib/translations.ts` |
| Colours and type sizes | `app/globals.css` |
| Logo | `public/brand`, `components/brand/Logo.tsx`, `app/icon.svg` |
| Decorative shapes | `public/graphics`, `components/graphics/Graphic.tsx` |
| Photographs | `public/images`, `lib/images.ts`, `lib/credits.ts` |
| Page titles and descriptions | `meta` in `lib/translations.ts` |

## Brand

Logo files are in `public/brand`, as SVG outlines that need no font. The PNG copies are for places that do not accept SVG.

| File | Use |
| --- | --- |
| `logo-primary-*` | Packaging, signboards, business cards |
| `logo-horizontal-*` | Website header, invoices, letterheads |
| `monogram-*` | Social media picture, stamps, small spaces |
| `*-one-colour-*` | Sack printing, stencils, rubber stamps, fax |
| `favicon.svg`, `favicon-512.png` | Browser tab, app icon |

- The L carries the K, and the arm of the K is a grain of rice. The gaps are stencil bridges: do not close them.
- Keep clear space around the logo equal to the width of the L's stem.
- Smallest sizes: monogram 5 mm or 16 px, horizontal logo 25 mm or 100 px wide.
- Do not recolour, tilt, outline or add effects to it.

| Colour | Hex | Use |
| --- | --- | --- |
| Forest green | `#19452F` | Logo, headings, main buttons |
| Deep green | `#102E20` | Dark backgrounds |
| Muted olive | `#687B4C` | Numerals, form lines |
| Warm gold | `#B99A54` | The grain, thin rules, one button per dark section |
| Soft ivory | `#F5F3E9` | Page background |
| White | `#FFFFFF` | Alternate background |
| Charcoal | `#252923` | Body text |

Headings are DM Serif Display, body text is DM Sans, and Tamil is Noto Sans Tamil. On wide screens the homepage photograph is cropped to the L of the monogram (`.hero-photo` in `app/globals.css`).

### Decorative shapes

The drawings in `public/graphics` are single-colour SVGs. `<Graphic name="plotA" className="w-40 text-olive" />` paints one in any brand colour, hides it from screen readers and ignores clicks.

| Drawing | Idea | Used for |
| --- | --- | --- |
| `organic/plot-*`, `curves/contours-*` | Paddy fields seen from above | Behind photographs, filling an empty corner |
| `grain/whole`, `broken`, `black` | The logo's grain: whole, snapped, dark | Telling the three products apart, with 01, 02, 03 |
| `grain/paddy-ear`, `curves/steps` | Paddy ear, stepped terraces | About page |
| `accents/sack`, `patterns/terrace` | Stamped sacks, heaped arcs | Wholesale page |
| `accents/kolam` | The pattern drawn at a doorstep to welcome people | Contact and "page not found" pages |
| `accents/four-grain` | Four grains meeting | Band at the foot of every page |

- One main shape per section, and leave some sections with none.
- No line drawings behind text. Solid pale shapes may sit behind it.
- `accents/four-grain` and `patterns/terrace` come from [Shapes Gallery](https://www.shapes.gallery/). The rest were drawn for LK TRADERS.

To list confirmed product specifications, fill in `specs` for the product in `lib/translations.ts`.

## Languages

English pages have no prefix (`/about`). Tamil pages start with `/ta` (`/ta/about`). Rewrites in `next.config.ts` map the English URLs to `app/[lang]`. The language switcher keeps the visitor on the same page and saves the choice in a cookie, so a returning Tamil reader who opens `/` goes to `/ta`.

To add a language, add its code to `locales` in `lib/i18n.ts`. TypeScript then requires a full dictionary in `lib/translations.ts`.

To add a page, create it under `app/[lang]` and add its name to `pages` in `next.config.ts`, and to `routes` in `lib/constants.ts` if it belongs in the footer and sitemap.

## Enquiry forms

The forms validate the details, then open WhatsApp with a prefilled message. Nothing is sent to or stored on a server, and the visitor must press send in WhatsApp.
