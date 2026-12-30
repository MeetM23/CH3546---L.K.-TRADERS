import { Graphic } from "@/components/graphics/Graphic";
import { Photo } from "@/components/ui/Photo";
import { TextLink } from "@/components/ui/TextLink";
import { routes } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { images } from "@/lib/images";

export async function Intro() {
  const { locale, t } = await getI18n();
  const { intro } = t.home;

  return (
    <section className="relative isolate overflow-x-clip">
      <div className="wrap grid-12 items-start gap-y-9 py-20 lg:py-36">
        <h2 className="h1 text-forest lg:col-span-8 lg:row-start-1">{intro.title}</h2>
        <div className="relative -mr-[var(--gutter)] ml-[22%] lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:mr-0 lg:ml-0">
          <div className="absolute bottom-[-9%] left-[-24%] -z-10 w-[88%] lg:bottom-[-13%] lg:left-[-29%] lg:w-[106%]">
            <Graphic name="plotB" className="text-leaf" />
            <Graphic name="contoursB" className="draw absolute inset-0 text-olive/60" />
          </div>
          <Photo
            src={images.clothBag}
            alt={intro.imageAlt}
            sizes="(min-width: 1024px) 32vw, 78vw"
            className="aspect-4/5 rounded-tl-[42%] lg:aspect-3/4"
          />
        </div>
        <p className="label text-forest lg:col-span-2 lg:row-start-2 lg:self-end lg:pb-1">{intro.label}</p>
        <div className="-mt-5 lg:col-span-5 lg:col-start-3 lg:row-start-2 lg:mt-0 lg:self-end">
          <p className="lead">{intro.text}</p>
          <TextLink href={localePath(locale, routes.about)} className="mt-6 -mb-2">
            {intro.link}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
