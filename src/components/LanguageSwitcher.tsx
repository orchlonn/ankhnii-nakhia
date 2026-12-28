"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const t = useTranslations("languageSwitcher");
  const other = useLocale() === "mn" ? "en" : "mn";

  return (
    <Link
      href={pathname}
      locale={other}
      lang={other}
      hrefLang={other}
      replace
      scroll={false}
      className={`flex min-h-11 items-center rounded-full px-4 font-medium text-ink transition-colors duration-200 hover:bg-sky ${className}`}
    >
      {t(other)}
    </Link>
  );
}
