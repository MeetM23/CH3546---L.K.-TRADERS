import { getI18n } from "@/lib/dictionary";

export async function Principles() {
  const { t } = await getI18n();
  const { why } = t.home;

  return (
    <section className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <h2 className="h2 text-forest">{why.title}</h2>
        <ol className="mt-10 lg:mt-14">
          {why.items.map((item, index) => (
            <li
              key={item.title}
              className="grid grid-cols-[4.5rem_1fr] items-baseline border-t border-line py-6 last:border-b lg:grid-cols-12 lg:gap-x-8 lg:py-5"
            >
              <span aria-hidden="true" className="h1 row-span-2 text-olive tabular-nums lg:col-span-2 lg:row-span-1">
                0{index + 1}
              </span>
              <h3 className="h3 lg:col-span-5">{item.title}</h3>
              <p className="relative col-start-2 mt-2 max-w-md lg:col-span-5 lg:col-start-8 lg:mt-0">
                <span
                  aria-hidden="true"
                  className="absolute top-[0.55em] -left-6 hidden size-2 rounded-full bg-gold lg:block"
                />
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
