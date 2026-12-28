import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Reveal from "@/components/ui/Reveal";
import { megaphone } from "@/objects";

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("news");

  return (
    <PageMain>
      <PageBanner title={t("badge")} subtitle={t("heroDescription")} object={megaphone} />
      <Reveal first className="shell pt-28 lg:pt-44">
        <div className="enter rounded-panel bg-linear-to-b from-mint-top to-mint-end px-7 py-14 lg:px-16 lg:py-24">
          <h2 className="text-title text-ink">{t("comingSoon")}</h2>
          <p
            className="enter mt-4 max-w-xl text-lg leading-relaxed"
            style={{ "--i": 1 } as CSSProperties}
          >
            {t("comingSoonDesc")}
          </p>
        </div>
      </Reveal>
      <CTABanner />
    </PageMain>
  );
}
