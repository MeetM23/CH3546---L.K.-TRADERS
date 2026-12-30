import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { routes } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { images } from "@/lib/images";

/**
 * Desktop: the photograph is cropped to the L of the monogram (see .hero-photo)
 * and the headline stands where the K stands. Phones: a poster, with the
 * headline set beside the falling rice.
 */
export async function Hero() {
  const { locale, t } = await getI18n();
  const { hero } = t.home;

  return (
    <section className="hero grid lg:h-[min(100svh,60rem)] lg:min-h-[42rem] lg:grid-cols-[var(--stem)_1fr] lg:grid-rows-[1fr_auto_var(--foot)]">
      <div className="hero-photo relative col-start-1 row-start-1 h-[min(78svh,42rem)] overflow-hidden bg-deep lg:col-[1/-1] lg:row-[1/-1] lg:h-auto">
        <Image
          src={images.fallingRice}
          alt={hero.imageAlt}
          fill
          preload
          fetchPriority="high"
          quality={70}
          sizes="(min-width: 1024px) 100vw, 640px"
          className="object-cover object-[24%_62%] lg:object-[50%_59%]"
        />
      </div>

      <h1 className="display relative col-start-1 row-start-1 mr-[var(--gutter)] ml-[44%] self-start pt-32 text-ivory lg:col-start-2 lg:mr-[var(--gutter)] lg:ml-[4.5vw] lg:self-end lg:pt-24 lg:text-forest">
        <span className="block">{hero.title[0]}</span>
        <span className="mt-[0.18em] block lg:mt-0 lg:whitespace-nowrap">{hero.title[1]}</span>
      </h1>

      <div className="relative col-start-1 row-start-2 px-[var(--gutter)] pt-9 pb-4 lg:col-start-2 lg:pt-6 lg:pr-[var(--gutter)] lg:pb-9 lg:pl-[4.5vw]">
        <p className="lead max-w-[34rem]">{hero.text}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href={localePath(locale, routes.products)}>{hero.explore}</ButtonLink>
          <WhatsAppButton
            message={t.whatsapp.general}
            variant="outline"
            label={`${hero.enquire} (WhatsApp, ${t.common.opensNewTab})`}
          >
            {hero.enquire}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
