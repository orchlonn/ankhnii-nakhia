import Image from "next/image";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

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

  const social =
    "grid size-11 place-items-center rounded-full bg-white/10 transition-colors duration-150 hover:bg-white/20";

  return (
    <footer className="on-dark bg-forest text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4">
          <div>
            <Link href="/" className="leaf-sm inline-block bg-white px-6 py-4">
              <Image
                src="/Company Logo.png"
                alt={t("companyName")}
                width={1768}
                height={410}
                sizes="180px"
                className="h-auto w-44"
              />
            </Link>
            <div className="mt-6 flex gap-3">
              <a href="#" className={social} aria-label="Facebook">
                <Facebook className="size-5" />
              </a>
              <a href="#" className={social} aria-label="Instagram">
                <Instagram className="size-5" />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-serif text-xl font-semibold">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 w-fit items-center text-white/85 transition-colors duration-150 hover:text-white"
                    >
                      <span className="link-line py-0.5">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-serif text-xl font-semibold">{t("contactTitle")}</h2>
            <ul className="mt-5 space-y-4 text-white/85">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-leaf-soft" aria-hidden />
                <span>{t("address")}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-leaf-soft" aria-hidden />
                <div className="flex flex-col items-start gap-2">
                  <a href="tel:+97698009898" className="link-line">{t("phone")}</a>
                  <a href="tel:+97699822129" className="link-line">{t("phone2")}</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-leaf-soft" aria-hidden />
                <a href="mailto:anhnii.nahia@gmail.com" className="link-line break-all">
                  {t("email")}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-white/15 pt-8 text-sm text-white/75">
          {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
