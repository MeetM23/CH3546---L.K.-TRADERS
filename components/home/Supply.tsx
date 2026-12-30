import { Graphic } from "@/components/graphics/Graphic";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { routes } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { images } from "@/lib/images";

export async function Supply() {
  const { locale, t } = await getI18n();
  const { supply } = t.home;

  return (
    <section className="relative isolate overflow-x-clip">
      <div className="wrap py-20 lg:py-36">
        <h2 className="h2 max-w-[12em] text-forest">{supply.title}</h2>
        <div className="grid-12 mt-10 gap-y-16 lg:mt-16">
          <article className="lg:col-span-8">
            <div className="relative">
              {/* Solid olive, because nothing has to be read on top of it. */}
              <div className="absolute top-[-13%] right-[-12%] -z-10 w-[62%] lg:top-[-15%] lg:right-[-26%] lg:w-[68%]">
                <Graphic name="plotA" className="text-olive" />
                <Graphic name="pulli" className="absolute top-[24%] right-[7%] hidden w-[36%] text-ivory/70 lg:block" />
              </div>
              <Photo
                src={images.juteSacks}
                alt={supply.wholesale.imageAlt}
                sizes="(min-width: 1024px) 64vw, 100vw"
                className="-mx-[var(--gutter)] aspect-4/3 lg:mr-0 lg:aspect-[16/10]"
              />
            </div>
            <div className="grid gap-x-8 gap-y-3 pt-6 lg:grid-cols-[1fr_1.6fr]">
              <h3 className="h2 text-forest">{supply.wholesale.title}</h3>
              <div className="lg:pt-2">
                <p className="max-w-lg text-lg">{supply.wholesale.text}</p>
                <ButtonLink href={`${localePath(locale, routes.wholesale)}#enquiry`} className="mt-6 w-full sm:w-auto">
                  {supply.wholesale.cta}
                </ButtonLink>
              </div>
            </div>
          </article>
          <article className="lg:col-span-3 lg:col-start-10 lg:pt-48">
            <Photo
              src={images.pouringRice}
              alt={supply.retail.imageAlt}
              sizes="(min-width: 1024px) 24vw, 62vw"
              className="mr-[34%] aspect-4/5 rounded-br-[42%] lg:mr-0"
            />
            <h3 className="h3 pt-6 text-forest">{supply.retail.title}</h3>
            <p className="mt-2">{supply.retail.text}</p>
            <WhatsAppButton
              message={t.whatsapp.retail}
              variant="outline"
              label={`${supply.retail.cta} (WhatsApp, ${t.common.opensNewTab})`}
              className="mt-5 w-full sm:w-auto"
            >
              {supply.retail.cta}
            </WhatsAppButton>
          </article>
        </div>
      </div>
    </section>
  );
}
