"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("languageSwitcher");
  const other = locale === "mn" ? "en" : "mn";

  return (
    <button
      type="button"
      lang={other}
      onClick={() => router.replace(pathname, { locale: other, scroll: false })}
      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-base font-medium text-ink transition-colors duration-150 hover:bg-mist"
    >
      <Globe className="size-5 text-pine" strokeWidth={1.75} aria-hidden />
      {t(other)}
    </button>
  );
}
