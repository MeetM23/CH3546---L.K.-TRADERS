import Link from "next/link";
import { Graphic, productGrain } from "@/components/graphics/Graphic";
import { ContactCta } from "@/components/shared/ContactCta";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import { productIds, routes } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("about");

export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const { about } = t;
  const products = localePath(locale, routes.products);

  return (
    <>
      <section className="relative isolate grid overflow-x-clip pt-18 lg:grid-cols-12 lg:pt-22">
        <div className="flex flex-col gap-8 px-[var(--gutter)] pt-8 pb-10 lg:col-span-8 lg:justify-between lg:pt-14 lg:pb-0">
          <div>
            <p className="label text-forest">{about.label}</p>
            <h1 className="h1 mt-5 max-w-[9.5em] text-forest">{about.title}</h1>
          </div>
          <p className="lead max-w-xl lg:max-w-md xl:max-w-xl">{about.lead}</p>
        </div>
        <div className="relative ml-[22%] lg:col-span-4 lg:ml-0">
          <div className="absolute bottom-[-10%] left-[-24%] -z-10 w-[90%] lg:bottom-[-14%] lg:left-[-42%] lg:w-[120%] xl:left-[-58%] xl:w-[135%]">
            <Graphic name="plotA" className="text-leaf" />
            <Graphic name="contoursA" className="draw-now absolute inset-0 text-olive/60" />
          </div>
          <Photo
            priority
            src={images.paddyEar}
            alt={about.heroAlt}
            sizes="(min-width: 1024px) 34vw, 100vw"
            className="aspect-4/5 rounded-bl-[42%] lg:aspect-auto lg:h-[min(46rem,calc(100svh-8rem))]"
          />
        </div>
      </section>

      <section className="wrap py-20 lg:py-36">
        <div className="grid-12 gap-y-4">
          <h2 className="label pt-2 text-forest lg:col-span-3">{about.work.title}</h2>
          <p className="h3 max-w-[32em] leading-snug lang-ta:leading-[1.65] lg:col-span-8">{about.work.text}</p>
        </div>

        <div className="grid-12 mt-20 gap-y-6 lg:mt-32">
          <div className="lg:col-span-3">
            <h2 className="label pt-2 text-forest">{about.range.title}</h2>
            <Graphic name="paddyEar" className="draw mt-10 hidden w-[72%] max-w-60 text-olive lg:block" />
          </div>
          <div className="lg:col-span-9">
            <ul className="border-b border-line">
              {productIds.map((id) => (
                <li key={id} className="border-t border-line">
                  <Link
                    href={`${products}#${id}`}
                    className="group grid items-baseline gap-x-8 gap-y-2 py-6 lg:grid-cols-[1fr_1fr_4rem]"
                  >
                    <span className="h2 text-forest decoration-gold decoration-1 underline-offset-8 group-hover:underline">
                      {t.products[id].name}
                    </span>
                    <span className="max-w-md">{t.products[id].description}</span>
                    <Graphic
                      name={productGrain[id]}
                      className="hidden w-16 self-center text-gold transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 lg:block"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <TextLink href={products} className="mt-5">
              {about.range.link}
            </TextLink>
          </div>
        </div>
      </section>

      <Photo
        src={images.spoons}
        alt={about.wideAlt}
        sizes="100vw"
        className="aspect-4/3 sm:aspect-2/1 lg:aspect-[5/2]"
        position="object-[60%_55%]"
      />

      {/* Three passages stepping down the page rather than three equal columns. */}
      <section className="relative isolate overflow-x-clip">
        <div className="wrap grid-12 relative gap-y-12 py-20 lg:py-32">
          {/* Runs just above each passage and steps down with them. */}
          <Graphic
            name="steps"
            className="draw absolute top-18 left-[var(--gutter)] hidden h-61 w-[calc(100%-2*var(--gutter))] text-olive/70 xl:block"
          />
          {about.approach.map((passage, index) => (
            <div
              key={passage.title}
              className={["lg:col-span-5", "lg:col-span-4 lg:pt-28", "lg:col-span-3 lg:pt-56"][index]}
            >
              <h2 className="h3 text-forest">{passage.title}</h2>
              <p className={["lead mt-4 max-w-md xl:max-w-96", "mt-4 max-w-md xl:max-w-76", "mt-4 max-w-md"][index]}>
                {passage.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
