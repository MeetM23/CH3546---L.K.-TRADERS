import { Phone } from "lucide-react";
import { Monogram } from "@/components/brand/Logo";
import { Graphic } from "@/components/graphics/Graphic";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";

/** Closes every page except the two that already end in a form. */
export async function ContactCta() {
  const { t } = await getI18n();

  return (
    <section className="relative isolate overflow-clip bg-forest text-ivory">
      <div className="absolute right-[-45%] bottom-[-22%] -z-10 w-[125%] lg:right-[-13%] lg:bottom-[-38%] lg:w-[60%]">
        <Graphic name="plotA" className="text-deep" />
        <Graphic name="contoursA" className="draw absolute inset-0 hidden text-olive/70 lg:block" />
      </div>
      <div className="wrap grid-12 items-end gap-y-10 py-20 lg:py-28">
        <div className="lg:col-span-8">
          <h2 className="h1 max-w-[11em]">{t.cta.title}</h2>
          <p className="lead mt-6 max-w-xl text-ivory/85">{t.cta.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton
              message={t.whatsapp.general}
              variant="gold"
              label={`${t.common.whatsappUs} (${t.common.opensNewTab})`}
            >
              {t.common.whatsappUs}
            </WhatsAppButton>
            <ButtonLink href={site.phoneHref} variant="outlineLight">
              <Phone aria-hidden="true" strokeWidth={1.75} className="size-4.5" />
              {t.common.call}
            </ButtonLink>
          </div>
        </div>
        {/* The mark, stamped large the way it would be on a sack. */}
        <Monogram className="hidden text-ivory lg:col-span-3 lg:col-start-10 lg:block" />
      </div>
    </section>
  );
}
