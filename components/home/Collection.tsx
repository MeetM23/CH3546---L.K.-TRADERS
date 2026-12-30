import { Graphic, ProductMark } from "@/components/graphics/Graphic";
import { Photo } from "@/components/ui/Photo";
import { ProductEnquiry } from "@/components/ui/ProductEnquiry";
import { getI18n } from "@/lib/dictionary";
import { images } from "@/lib/images";

/** Each product has its own composition, so none of the three reads as a card in a row. */
export async function Collection() {
  const { t } = await getI18n();
  const { products } = t;
  const copy = t.home.products;

  return (
    <section aria-labelledby="collection">
      <div className="relative isolate overflow-x-clip bg-white">
        <div className="wrap pt-20 lg:pt-32">
          <p className="label text-forest">{copy.label}</p>
          <h2 id="collection" className="h2 mt-4 max-w-[13em] text-forest">
            {copy.title}
          </h2>
        </div>

        {/* Regular: one tall photograph running off the left edge. */}
        <article className="relative mt-10 grid lg:mt-20 lg:grid-cols-12">
          {/* The empty upper half of the column becomes the field the grain came from. */}
          <div className="absolute top-[-32%] right-[-12%] -z-10 hidden w-[46%] lg:block xl:top-[-21%] xl:w-[54%]">
            <Graphic name="plotA" className="text-ivory" />
            <Graphic name="contoursA" className="draw absolute inset-0 text-olive/45" />
          </div>
          <Photo
            src={images.regularSpoon}
            alt={copy.imageAlts.regular}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="mr-[var(--gutter)] aspect-4/5 lg:col-span-7 lg:mr-0 lg:aspect-auto lg:h-[min(50rem,56vw)]"
          />
          <div className="px-[var(--gutter)] pt-7 lg:col-span-5 lg:self-end lg:pt-0 lg:pl-[5vw]">
            <ProductMark id="regular" className="mb-3 text-olive lg:mb-5" />
            <h3 className="h1 text-forest">{products.regular.name}</h3>
            <p className="mt-4 max-w-md text-lg">{products.regular.description}</p>
            <ProductEnquiry id="regular" variant="outline" className="mt-7 w-full sm:w-auto" />
          </div>
        </article>

        {/* Broken: a shallow band of texture, with the words set beneath it in a line. */}
        <article className="pt-20 pb-20 lg:pt-32 lg:pb-28">
          <div className="relative">
            <Photo
              src={images.brokenWide}
              alt={copy.imageAlts.broken}
              sizes="100vw"
              className="aspect-16/10 sm:aspect-[21/8] lg:aspect-[32/9]"
            />
            {/* Laid over the edge like a label on a sack. */}
            <div className="absolute right-[var(--gutter)] bottom-0 grid size-24 translate-y-1/3 place-content-center gap-3 rounded-tl-[2.5rem] rounded-br-[2.5rem] bg-forest text-ivory lg:top-0 lg:bottom-auto lg:size-44 lg:-translate-y-1/3 lg:gap-5 lg:rounded-tl-[4.5rem] lg:rounded-br-[4.5rem]">
              <Graphic name="broken" className="w-14 text-gold lg:w-24" />
              <span aria-hidden="true" className="h3 text-center tabular-nums">
                02
              </span>
            </div>
          </div>
          <div className="wrap grid-12 items-end gap-y-4 pt-7 lg:pt-9">
            <h3 className="h1 text-forest lg:col-span-5">{products.broken.name}</h3>
            <p className="max-w-md text-lg lg:col-span-4">{products.broken.description}</p>
            <ProductEnquiry
              id="broken"
              variant="outline"
              className="mt-3 w-full sm:w-auto lg:col-span-3 lg:mt-0 lg:justify-self-end"
            />
          </div>
        </article>
      </div>

      {/* Black: the page itself goes dark. */}
      <article className="bg-charcoal text-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="order-2 flex flex-col items-start px-[var(--gutter)] pt-8 pb-14 lg:order-1 lg:col-span-5 lg:justify-between lg:py-20 lg:pr-[4vw]">
            <div>
              <ProductMark id="black" className="mb-3 text-gold lg:mb-5" />
              <h3 className="h1">{products.black.name}</h3>
            </div>
            <div className="w-full">
              <p className="mt-4 max-w-sm text-lg text-ivory/85">{products.black.description}</p>
              <ProductEnquiry id="black" variant="outlineLight" className="mt-7 w-full sm:w-auto" />
            </div>
          </div>
          <Photo
            src={images.blackTray}
            alt={copy.imageAlts.black}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="order-1 aspect-6/5 lg:order-2 lg:col-span-7 lg:aspect-[3/2]"
          />
        </div>
      </article>
    </section>
  );
}
