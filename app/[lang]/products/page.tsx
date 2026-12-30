import { Graphic, ProductMark } from "@/components/graphics/Graphic";
import { ContactCta } from "@/components/shared/ContactCta";
import { Photo } from "@/components/ui/Photo";
import { ProductEnquiry } from "@/components/ui/ProductEnquiry";
import { TextLink } from "@/components/ui/TextLink";
import { productIds, routes, type ProductId } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("products");

/** Longer description, confirmed specifications if there are any, and what to ask. */
async function ProductNotes({ id, className = "" }: { id: ProductId; className?: string }) {
  const { t } = await getI18n();
  const product = t.products[id];
  const copy = t.productsPage;

  return (
    <div className={className}>
      <p className="lead">{product.description}</p>
      <p className="mt-4">{product.detail}</p>
      {product.specs.length > 0 && (
        <>
          <h3 className="label mt-7 text-forest">{copy.specsTitle}</h3>
          <dl className="mt-2 border-b border-line">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-6 border-t border-line py-2">
                <dt>{spec.label}</dt>
                <dd className="font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <h3 className="label mt-7 text-forest">{copy.askTitle}</h3>
      <ul className="mt-2 border-b border-line">
        {copy.askItems.map((item) => (
          <li key={item} className="border-t border-line py-2">
            {item}
          </li>
        ))}
      </ul>
      <ProductEnquiry id={id} className="mt-7 w-full sm:w-auto" />
    </div>
  );
}

export default async function ProductsPage() {
  const { locale, t } = await getI18n();
  const { products } = t;
  const copy = t.productsPage;

  return (
    <>
      <section className="wrap pt-18 lg:pt-22">
        <div className="grid-12 items-end gap-y-8 pt-8 pb-12 lg:pt-14 lg:pb-20">
          <h1 className="h1 text-forest lg:col-span-7">{copy.title}</h1>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="lead">{copy.lead}</p>
            <nav aria-label={t.nav.products} className="mt-5">
              <ul className="flex flex-wrap gap-x-6">
                {productIds.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="block py-2.5 font-medium text-forest underline decoration-gold decoration-1 underline-offset-8 hover:decoration-2"
                    >
                      {products[id].name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* Regular: the bowl, large, with the name set over the corner of the page. */}
      <article id="regular" className="grid lg:grid-cols-12">
        <Photo
          priority
          src={images.regularTray}
          alt={copy.imageAlts.regular}
          sizes="(min-width: 1024px) 67vw, 100vw"
          className="aspect-square rounded-bl-[30%] sm:aspect-4/3 lg:order-2 lg:col-span-8 lg:aspect-auto lg:min-h-[44rem] lg:rounded-bl-[14rem]"
        />
        <div className="flex flex-col gap-6 px-[var(--gutter)] pt-8 lg:order-1 lg:col-span-4 lg:justify-between lg:gap-12 lg:pt-0 lg:pr-[3vw]">
          <div>
            <ProductMark id="regular" className="mb-3 text-olive lg:hidden" />
            <span aria-hidden="true" className="h3 mb-3 hidden text-olive tabular-nums lg:block">
              01
            </span>
            <h2 className="h2 text-forest">{products.regular.name}</h2>
            <Graphic name="wholeLarge" className="mt-8 hidden w-full text-gold lg:block" />
          </div>
          <ProductNotes id="regular" />
        </div>
      </article>

      {/* Broken: smaller picture, and the words do more of the work. */}
      <article id="broken" className="relative isolate overflow-x-clip">
        <div className="wrap grid-12 items-start gap-y-8 py-20 lg:py-36">
          <div className="lg:col-span-6 lg:mb-6">
            <ProductMark id="broken" className="mb-3 text-olive lg:hidden" />
            <span aria-hidden="true" className="h3 mb-3 hidden text-olive tabular-nums lg:block">
              02
            </span>
            <h2 className="h1 text-forest">{products.broken.name}</h2>
          </div>
          <Graphic
            name="brokenLarge"
            className="hidden self-end text-gold lg:col-span-5 lg:col-start-7 lg:mb-6 lg:block"
          />
          <div className="relative -order-1 mr-[30%] lg:order-none lg:col-span-5 lg:mr-0">
            <div className="absolute top-[14%] right-[-30%] -z-10 w-[92%] lg:top-auto lg:right-auto lg:bottom-[-24%] lg:left-[-24%] lg:w-[118%]">
              <Graphic name="plotC" className="text-leaf" />
              <Graphic name="contoursC" className="draw absolute inset-0 text-olive/60" />
            </div>
            <Photo
              src={images.brokenClose}
              alt={copy.imageAlts.broken}
              sizes="(min-width: 1024px) 40vw, 70vw"
              className="aspect-4/3 lg:aspect-5/4"
            />
          </div>
          <ProductNotes id="broken" className="lg:col-span-5 lg:col-start-7" />
        </div>
      </article>

      {/* Black: a wide, dark still life with the notes beneath. */}
      <article id="black">
        <Photo
          src={images.blackBowl}
          alt={copy.imageAlts.black}
          sizes="100vw"
          className="aspect-4/3 lg:aspect-[5/2]"
          position="object-[50%_60%]"
        />
        <div className="wrap grid-12 gap-y-6 pt-8 lg:pt-12">
          <div className="lg:col-span-6">
            <ProductMark id="black" className="mb-3 text-olive lg:hidden" />
            <span aria-hidden="true" className="h3 mb-3 hidden text-olive tabular-nums lg:block">
              03
            </span>
            <h2 className="h1 text-forest">{products.black.name}</h2>
            <Graphic name="blackLarge" className="mt-20 hidden w-[84%] text-charcoal lg:block" />
          </div>
          <ProductNotes id="black" className="lg:col-span-5 lg:col-start-8" />
        </div>
      </article>

      <div className="wrap py-16 lg:py-24">
        <p className="lead flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-6">
          {copy.bulkPrompt}
          <TextLink href={`${localePath(locale, routes.wholesale)}#enquiry`}>{copy.bulkLink}</TextLink>
        </p>
      </div>

      <ContactCta />
    </>
  );
}
