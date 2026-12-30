import { Graphic } from "@/components/graphics/Graphic";
import { ButtonLink } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { productIds } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("wholesale");

export default async function WholesalePage() {
  const { t } = await getI18n();
  const copy = t.wholesale;

  return (
    <>
      <section className="pt-18 lg:pt-22">
        <div className="relative isolate grid overflow-clip bg-deep text-ivory lg:grid-cols-2">
          <div className="absolute right-[-38%] bottom-[-8%] -z-10 w-[120%] lg:top-[-52%] lg:lang-ta:top-[-68%] lg:right-[-8%] lg:bottom-auto lg:w-[54%]">
            <Graphic name="plotA" className="text-forest" />
            <Graphic name="contoursA" className="draw-now absolute inset-0 hidden text-olive/70 lg:block" />
          </div>
          <Photo
            priority
            src={images.tiedSacks}
            alt={copy.heroAlt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-4/3 lg:aspect-auto lg:min-h-[min(44rem,calc(100svh-5.5rem))] lg:rounded-br-[14rem]"
          />
          <div className="px-[var(--gutter)] py-12 lg:self-end lg:py-16 lg:pl-[4vw]">
            <h1 className="h1">{copy.title}</h1>
            <p className="lead mt-6 max-w-lg text-ivory/85">{copy.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="#enquiry" variant="gold">
                {copy.cta}
              </ButtonLink>
              <WhatsAppButton
                message={t.whatsapp.wholesale}
                variant="outlineLight"
                label={`${t.common.whatsappUs} (${t.common.opensNewTab})`}
              >
                {t.common.whatsappUs}
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap relative py-20 lg:py-28">
        <Graphic
          name="terrace"
          className="draw absolute top-20 right-[var(--gutter)] hidden w-32 text-olive lg:top-28 lg:block"
        />
        <h2 className="h2 max-w-[11em] text-forest">{copy.detailsTitle}</h2>
        <dl className="mt-10 grid gap-x-8 gap-y-8 lg:mt-14 lg:grid-cols-[1fr_1fr_1.4fr]">
          {copy.details.map((detail, index) => (
            <div key={detail.title} className="border-t border-forest pt-4">
              <dt className="h3 flex items-baseline justify-between gap-4">
                {detail.title}
                <span aria-hidden="true" className="flex gap-1.5">
                  {Array.from({ length: index + 1 }, (_, dot) => (
                    <span key={dot} className="size-2 rounded-full bg-gold" />
                  ))}
                </span>
              </dt>
              <dd className="mt-3 max-w-sm">{detail.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="enquiry" className="bg-white">
        <div className="wrap grid-12 relative gap-y-10 py-20 lg:py-28">
          {/* Two sacks standing on the edge of the section. */}
          <div className="absolute bottom-0 left-[var(--gutter)] hidden w-[26%] max-w-88 items-end lg:flex">
            <Graphic name="sack" className="relative z-10 w-[62%] shrink-0 text-forest" />
            <Graphic name="sack" className="-ml-[8%] w-[46%] shrink-0 text-olive/45" />
          </div>
          <div className="lg:col-span-4 lg:pb-96">
            <h2 className="h2 text-forest">{copy.formTitle}</h2>
            <p className="lead mt-5 max-w-sm">{copy.formText}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <EnquiryForm
              kind="wholesale"
              copy={t.form}
              intro={t.whatsapp.formWholesale}
              productNames={productIds.map((id) => t.products[id].name)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
