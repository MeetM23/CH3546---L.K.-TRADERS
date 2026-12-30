import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Graphic, productGrain, productNumber } from "@/components/graphics/Graphic";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { productIds, routes } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { images } from "@/lib/images";

/** One grain of rice, 100 units long, lying flat with its left tip at the origin. */
const GRAIN = "M0 0C2-10 18-16 46-16C72-16 92-10 100-1C93 10 74 16 48 16C20 16 0 11 0 0Z";

/**
 * Grains that have rolled out of the photograph: x, y, turn, size, and whether
 * the grain is gold. Close together where they leave the picture, then thinning.
 */
const spill: [number, number, number, number, boolean?][] = [
  [0, 112, -8, 0.34],
  [30, 88, 32, 0.3],
  [62, 122, -24, 0.32],
  [104, 98, 14, 0.28],
  [142, 118, -38, 0.3, true],
  [190, 92, 8, 0.26],
  [238, 104, -20, 0.28],
  [292, 78, -46, 0.24, true],
];

/**
 * Drawn grains. Ivory with a green outline, so on the photograph they read as
 * rice and on the ivory page as a line drawing of it.
 */
function Spill({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 320 150" aria-hidden="true" className={`pointer-events-none absolute overflow-visible ${className}`}>
      {spill.map(([x, y, turn, size, gold]) => (
        <path
          key={`${x}-${y}`}
          d={GRAIN}
          transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}
          vectorEffect="non-scaling-stroke"
          strokeWidth="1.25"
          className={gold ? "fill-gold" : "fill-ivory stroke-forest"}
        />
      ))}
    </svg>
  );
}

/** The curve that crops the photograph (see .hero-photo), drawn again as a gold line beside it. */
function Edge({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full overflow-visible ${className}`}
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A headline line with its full stop in gold. */
function Line({ text }: { text: string }) {
  if (!text.endsWith(".")) return text;
  return (
    <>
      {text.slice(0, -1)}
      <span className="text-gold">.</span>
    </>
  );
}

/**
 * The photograph and the page are two halves of one sheet. A long curve, the
 * side of a grain, crops the picture; a gold line follows the cut, and a few
 * drawn grains roll across it onto the ivory. Phones get the same idea turned
 * on its side: picture above, curve along its foot, text below.
 */
export async function Hero() {
  const { locale, t } = await getI18n();
  const { hero } = t.home;
  const products = localePath(locale, routes.products);

  return (
    <section className="hero relative isolate overflow-x-clip lg:h-[min(100svh,60rem,75vw)] lg:min-h-[42rem]">
      <div className="relative h-[40svh] max-h-[25rem] min-h-[16rem] md:h-[52svh] md:max-h-[34rem] lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:max-h-none lg:min-h-0 lg:w-(--hero-photo)">
        <div className="hero-photo absolute inset-0 bg-deep">
          <Image
            src={images.fallingRice}
            alt={hero.imageAlt}
            fill
            preload
            fetchPriority="high"
            quality={70}
            sizes="(min-width: 1024px) 112vw, (min-width: 768px) 125vw, 180vw"
            className="object-cover object-[0%_100%]"
          />
          {/* Quietens the top of the pour so the logo and menu read cleanly over it. */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-deep/90 to-transparent lg:from-deep/50" />
        </div>

        <Edge d="M100 91C72 102 30 101 0 94" className="translate-y-2 text-gold lg:hidden" />
        <Edge d="M80 0C88 25 102 70 96.5 100" className="hidden translate-x-3 text-gold lg:block" />

        <p className="hero-label absolute top-20 left-[calc(var(--gutter)/2)] flex -translate-x-1/2 rotate-180 items-center gap-3 text-[0.625rem] tracking-[0.14em] whitespace-nowrap text-ivory/80 [writing-mode:vertical-rl] sm:text-[0.6875rem] sm:tracking-[0.18em] lg:top-1/2 lg:-translate-y-1/2 lang-ta:tracking-normal">
          <span aria-hidden="true" className="hidden h-8 w-px bg-gold lg:block" />
          {hero.labels.trade}
        </p>

        <Spill className="-bottom-7 left-[42%] w-[54%] max-w-64 lg:bottom-[9.5%] lg:left-[90%] lg:w-[clamp(14rem,23vw,22rem)] lg:max-w-none" />
      </div>

      <div className="relative px-(--gutter) pt-9 pb-10 lg:ml-(--hero-text) lg:flex lg:h-full lg:flex-col lg:pt-22 lg:pb-0 lg:pl-0">
        {/* Carries the line of the header across the text column. */}
        <div aria-hidden="true" className="hidden h-px bg-line lg:block" />

        <div className="lg:flex lg:flex-1 lg:flex-col lg:justify-center lg:py-8">
          <p className="hero-label flex items-center gap-3 text-forest">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {hero.labels.supply}
          </p>

          <h1 className="hero-title mt-4 text-forest lg:mt-7">
            <span className="block whitespace-nowrap">
              <Line text={hero.title[0]} />
            </span>
            <span className="block pl-[0.5em] whitespace-nowrap lg:pl-[0.75em]">
              <Line text={hero.title[1]} />
            </span>
          </h1>

          <p className="mt-4 max-w-[27rem] text-[1.0625rem] leading-[1.6] text-pretty text-charcoal/85 lg:mt-7 lg:text-lg lang-ta:leading-[1.8]">
            {hero.text}
          </p>

          {/* Equal columns keep the two buttons one size. Tamil labels are longer, so they stack. */}
          <div className="mt-6 grid gap-3 sm:inline-grid sm:auto-cols-fr sm:grid-flow-col lg:mt-9 lg:self-start lang-ta:sm:grid-flow-row">
            <ButtonLink href={products} className="group">
              {hero.explore}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-[1.125rem] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              />
            </ButtonLink>
            <WhatsAppButton
              message={t.whatsapp.general}
              variant="quiet"
              label={`${hero.enquire} (WhatsApp, ${t.common.opensNewTab})`}
            >
              {hero.enquire}
            </WhatsAppButton>
          </div>
        </div>

        {/* The three kinds of rice, each with its number and grain as on the rest of the site. */}
        <ul className="hero-label mt-9 grid grid-cols-3 gap-x-4 border-t border-line pt-2 text-forest lg:mt-0 lg:py-3 xl:flex xl:justify-between xl:gap-x-6">
          {productIds.map((id, index) => (
            <li key={id}>
              <Link
                href={`${products}#${id}`}
                aria-label={t.products[id].name}
                className="group flex flex-col gap-1.5 py-2.5 xl:flex-row xl:items-center xl:gap-2.5"
              >
                <span aria-hidden="true" className="flex items-center gap-2.5">
                  <Graphic name={productGrain[id]} className="w-9 text-forest" />
                  <span className="hidden text-charcoal/55 tabular-nums sm:block">{productNumber[id]}</span>
                </span>
                <span className="decoration-gold decoration-2 underline-offset-4 group-hover:underline">
                  {hero.labels.range[index]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
