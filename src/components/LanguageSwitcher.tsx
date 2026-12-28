"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const t = useTranslations("languageSwitcher");
  const other = useLocale() === "mn" ? "en" : "mn";

  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      replace
      scroll={false}
      className="bar-glass grid size-12 place-items-center rounded-full text-[0.9375rem] font-semibold uppercase"
    >
      {other}
      <span lang={other} className="sr-only">
        {t(other)}
      </span>
    </Link>
  );
}
