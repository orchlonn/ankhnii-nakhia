import { Facebook, Instagram } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Wordmark } from "./ui/Logo";

const social =
  "grid size-12 place-items-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-white/20";

export default async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("header.nav.servicesDropdown");

  const columns = [
    {
      title: t("quickLinksTitle"),
      links: [
        { label: t("quickLinks.about"), href: "/about" },
        { label: t("quickLinks.services"), href: "/services" },
        { label: t("quickLinks.contact"), href: "/contact" },
      ],
    },
    {
      title: t("servicesTitle"),
      links: [
        { label: nav("distribution"), href: "/services/distribution" },
        { label: nav("pharmacy"), href: "/services/pharmacy" },
        { label: nav("childrenHospital"), href: "/services/children-hospital" },
      ],
    },
  ];

  return (
    <footer className="on-dark overflow-clip bg-forest text-dew">
      <div className="shell grid gap-12 pb-14 pt-16 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.6fr] lg:pb-24 lg:pt-28">
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-lg font-semibold text-white">{column.title}</h2>
            <ul className="mt-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 w-fit items-center text-lg transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="sm:col-span-2 lg:col-span-1">
          <h2 className="sr-only">{t("contactTitle")}</h2>
          <p className="flex flex-col items-start gap-1 text-heading text-white lg:-mt-1.5">
            <a href="tel:+97698009898" className="transition-colors duration-200 hover:text-sprout">
              {t("phone")}
            </a>
            <a href="tel:+97699822129" className="transition-colors duration-200 hover:text-sprout">
              {t("phone2")}
            </a>
          </p>
          <address className="mt-5 text-lg not-italic leading-relaxed">
            <a
              href="mailto:anhnii.nahia@gmail.com"
              className="inline-flex min-h-11 items-center break-all transition-colors duration-200 hover:text-white"
            >
              {t("email")}
            </a>
            <br />
            {t("address")}
          </address>
          <div className="mt-6 flex gap-2">
            <a href="#" className={social} aria-label="Facebook">
              <Facebook aria-hidden className="size-5" />
            </a>
            <a href="#" className={social} aria-label="Instagram">
              <Instagram aria-hidden className="size-5" />
            </a>
          </div>
        </div>
      </div>

      <p className="shell text-sm">{t("copyright")}</p>
      <div className="shell mt-8">
        <Wordmark className="surface block w-full translate-y-[8%] fill-brand" />
      </div>
    </footer>
  );
}
