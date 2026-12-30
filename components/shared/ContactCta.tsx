import { Phone } from "lucide-react";
import { Monogram } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";

/** Closes every page except the two that already end in a form. */
export async function ContactCta() {
  const { t } = await getI18n();

  return (
    <section className="bg-forest text-ivory">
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
