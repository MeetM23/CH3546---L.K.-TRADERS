import Image, { type StaticImageData } from "next/image";
import { Graphic, productGrain } from "@/components/graphics/Graphic";
import { productIds, type ProductId } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { images } from "@/lib/images";

const macro: Record<ProductId, StaticImageData> = {
  regular: images.regularGrain,
  broken: images.brokenGrain,
  black: images.blackGrain,
};

/** The three textures touching, at the same scale. Pointing at one gives it more room. */
export async function GrainStudy() {
  const { t } = await getI18n();
  const { grain } = t.home;

  return (
    <section className="pt-20 lg:pt-32">
      <div className="wrap grid-12 items-end gap-y-4 pb-10 lg:pb-14">
        <h2 className="h1 text-forest lg:col-span-7">{grain.title}</h2>
        <p className="lead lg:col-span-4 lg:col-start-9">{grain.text}</p>
      </div>
      <div className="flex flex-col sm:flex-row">
        {productIds.map((id) => (
          <figure
            key={id}
            className="group transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-0 sm:grow sm:hover:grow-[1.5]"
          >
            <div className="relative h-52 overflow-hidden bg-line sm:h-[clamp(22rem,44vw,40rem)]">
              <Image
                src={macro[id]}
                alt={grain.items[id].imageAlt}
                fill
                quality={70}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="px-[var(--gutter)] pt-4 pb-7 sm:px-5 sm:pb-0 lg:first:pl-[var(--gutter)]">
              <span className="flex items-center justify-between gap-4 font-medium text-forest">
                {t.products[id].name}
                <Graphic
                  name={productGrain[id]}
                  className="w-12 text-olive transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-2 group-hover:-rotate-12"
                />
              </span>
              <span className="block">{grain.items[id].text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
