import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Achievements from "@/components/Achievements";
import CTABanner from "@/components/CTABanner";
import Highlights from "@/components/Highlights";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import StatPills from "@/components/StatPills";
import PhotoStrip from "@/components/ui/PhotoStrip";
import Reveal from "@/components/ui/Reveal";
import { companyPhotos } from "@/photos";

export default async function CompanyPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("about");
  const controls = await getTranslations("controls");

  return (
    <PageMain>
      <PageBanner title={t("history.title")} photo={companyPhotos[0]} focus="50% 55%" />
      <section className="shell py-16 lg:py-28">
        <Reveal className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <p className="enter text-lead text-ink">{t("history.p1")}</p>
          <div className="enter prose-text space-y-5" style={{ "--i": 1 } as CSSProperties}>
            <p>{t("history.p2")}</p>
            <p>{t("history.p3")}</p>
            <p>{t("history.p4")}</p>
          </div>
        </Reveal>
        <div className="mt-14 lg:mt-24">
          <StatPills inRow />
        </div>
        <Highlights className="mt-14 lg:mt-24" />
      </section>
      <Reveal>
        <div className="enter">
          <PhotoStrip
            photos={companyPhotos}
            label={t("history.title")}
            previousLabel={controls("previous")}
            nextLabel={controls("next")}
          />
        </div>
      </Reveal>
      <Achievements />
      <CTABanner />
    </PageMain>
  );
}
