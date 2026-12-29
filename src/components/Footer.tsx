import { Facebook, Instagram } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Logo from "./ui/Logo";

const footerLink =
  "flex min-h-11 w-fit items-center transition-colors duration-200 hover:text-white";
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
    <footer className="p-(--frame) pt-0">
      <div className="on-dark panel-shell relative grid grid-cols-2 gap-x-8 gap-y-10 rounded-panel bg-night pb-8 pt-12 text-haze lg:grid-cols-[1.3fr_1fr_1fr_1.4fr] lg:pt-16">
        <div className="col-span-2 lg:col-span-1">
          <Link
            href="/"
            className="block w-fit rounded-lg [--logo-mark:var(--color-lime)] [--logo:white]"
          >
            <span className="sr-only">{t("companyName")}</span>
            <Logo className="h-auto w-44" />
          </Link>
          <div className="mt-6 flex gap-2">
            <a href="#" className={social} aria-label="Facebook">
              <Facebook aria-hidden className="size-5" />
            </a>
            <a href="#" className={social} aria-label="Instagram">
              <Instagram aria-hidden className="size-5" />
            </a>
          </div>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-semibold text-white">{column.title}</h2>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-semibold text-white">{t("contactTitle")}</h2>
          <address className="mt-2 not-italic">
            <a href="tel:+97698009898" className={footerLink}>
              {t("phone")}
            </a>
            <a href="tel:+97699822129" className={footerLink}>
              {t("phone2")}
            </a>
            <a href="mailto:anhnii.nahia@gmail.com" className={`${footerLink} break-all`}>
              {t("email")}
            </a>
            <p className="mt-2 max-w-72">{t("address")}</p>
          </address>
        </div>
        <p className="col-span-full border-t border-white/15 pt-6 text-[0.9375rem]">
          {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
