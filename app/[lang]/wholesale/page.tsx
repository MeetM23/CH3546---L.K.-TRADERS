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
        <div className="grid bg-deep text-ivory lg:grid-cols-2">
          <Photo
            priority
            src={images.tiedSacks}
            alt={copy.heroAlt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-4/3 lg:aspect-auto lg:min-h-[min(44rem,calc(100svh-5.5rem))]"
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

      <section className="wrap py-20 lg:py-28">
        <h2 className="h2 max-w-[11em] text-forest">{copy.detailsTitle}</h2>
        <dl className="mt-10 grid gap-x-8 gap-y-8 lg:mt-14 lg:grid-cols-[1fr_1fr_1.4fr]">
          {copy.details.map((detail) => (
            <div key={detail.title} className="border-t border-forest pt-4">
              <dt className="h3">{detail.title}</dt>
              <dd className="mt-3 max-w-sm">{detail.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="enquiry" className="bg-white">
        <div className="wrap grid-12 gap-y-10 py-20 lg:py-28">
          <div className="lg:col-span-4">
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
