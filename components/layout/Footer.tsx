import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { productIds, routeKeys, routes, site } from "@/lib/constants";
import { getI18n } from "@/lib/dictionary";
import { localePath } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

const linkClass = "inline-block py-1.5 underline-offset-4 hover:text-forest hover:underline";

export async function Footer() {
  const { locale, t } = await getI18n();

  return (
    <footer className="pb-20 md:pb-0">
      <div className="wrap">
        <div className="grid-12 grid-cols-2 gap-y-10 lg:grid-cols-12 py-14 lg:py-20">
          <div className="col-span-2 lg:col-span-5">
            <Logo className="h-12 text-forest lg:h-14" />
            <p className="mt-6 max-w-sm">{t.footer.tagline}</p>
          </div>
          <nav aria-label={t.footer.pages} className="lg:col-span-2">
            <h2 className="label mb-2 text-forest">{t.footer.pages}</h2>
            <ul>
              {routeKeys.map((key) => (
                <li key={key}>
                  <Link href={localePath(locale, routes[key])} className={linkClass}>
                    {t.nav[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.footer.products} className="lg:col-span-2">
            <h2 className="label mb-2 text-forest">{t.footer.products}</h2>
            <ul>
              {productIds.map((id) => (
                <li key={id}>
                  <Link href={`${localePath(locale, routes.products)}#${id}`} className={linkClass}>
                    {t.products[id].name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 lg:col-span-3">
            <h2 className="label mb-2 text-forest">{t.footer.contact}</h2>
            <ul>
              <li>
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(t.whatsapp.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.common.whatsapp} (${t.common.opensNewTab})`}
                  className={linkClass}
                >
                  {t.common.whatsapp}
                </a>
              </li>
            </ul>
            {site.address && <p className="mt-2 whitespace-pre-line">{site.address[locale]}</p>}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line py-5 text-sm">
          <p>
            © {site.name}. {t.footer.rights}
          </p>
          <Link href={localePath(locale, "/credits")} className="py-2 underline underline-offset-4 hover:text-forest">
            {t.footer.photos}
          </Link>
        </div>
      </div>
      <div aria-hidden="true" className="grain-band text-forest" />
    </footer>
  );
}
