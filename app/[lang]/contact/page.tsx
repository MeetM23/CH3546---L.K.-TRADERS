import type { ReactNode } from "react";
import { Graphic } from "@/components/graphics/Graphic";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const generateMetadata = () => pageMetadata("contact");

const linkClass = "h3 inline-block py-1 text-forest decoration-gold decoration-1 underline-offset-8 hover:underline";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid items-baseline gap-x-8 border-t border-line py-4 sm:grid-cols-[8rem_1fr]">
      <dt className="label">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

export default async function ContactPage() {
  const { locale, t } = await getI18n();
  const copy = t.contact;

  return (
    <>
      <section className="wrap relative isolate pt-18 lg:pt-22">
        {/* A kolam, the pattern drawn at the doorstep to welcome whoever comes. */}
        <Graphic
          name="kolam"
          className="draw-now absolute bottom-8 left-[28%] -z-10 hidden w-[20%] max-w-76 text-gold lg:block lg:lang-ta:w-[13%]"
        />
        <div className="grid-12 gap-y-10 pt-8 pb-16 lg:pt-14 lg:pb-24">
          <h1 className="h1 text-forest lg:col-span-6">{copy.title}</h1>
          <div className="lg:col-span-6">
            <p className="lead max-w-lg">{copy.lead}</p>
            <dl className="mt-8 border-b border-line">
              <Row label={t.common.whatsapp}>
                <a
                  href={whatsappUrl(t.whatsapp.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.common.whatsapp}: ${site.phoneDisplay} (${t.common.opensNewTab})`}
                  className={linkClass}
                >
                  {site.phoneDisplay}
                </a>
              </Row>
              <Row label={t.common.phone}>
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              </Row>
              <Row label={t.common.email}>
                <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                  {site.email}
                </a>
              </Row>
              {/* Shown once the address is set in lib/constants.ts. */}
              {site.address && (
                <Row label={t.common.address}>
                  <span className="whitespace-pre-line">{site.address[locale]}</span>
                </Row>
              )}
            </dl>
          </div>
        </div>
      </section>

      <section className="grid bg-white lg:grid-cols-12">
        <Photo
          src={images.woodenScoop}
          alt={copy.imageAlt}
          sizes="(min-width: 1024px) 42vw, 100vw"
          position="object-[45%_50%]"
          className="aspect-3/2 lg:col-span-5 lg:aspect-auto lg:rounded-tr-[14rem]"
        />
        <div className="px-[var(--gutter)] py-16 lg:col-span-7 lg:py-24 lg:pl-[6vw]">
          <h2 className="h2 mb-9 text-forest">{copy.formTitle}</h2>
          <EnquiryForm kind="contact" copy={t.form} intro={t.whatsapp.formContact} productNames={[]} />
        </div>
      </section>

      {/* Shown once the Google Maps embed link is set in lib/constants.ts. */}
      {site.googleMapsEmbedUrl && (
        <section className="wrap py-16 lg:py-24">
          <h2 className="h2 mb-8 text-forest">{copy.locationTitle}</h2>
          <iframe
            src={site.googleMapsEmbedUrl}
            title={t.common.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-96 w-full border-0 lg:h-[30rem]"
          />
        </section>
      )}
    </>
  );
}
