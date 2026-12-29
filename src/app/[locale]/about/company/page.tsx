import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Achievements from "@/components/Achievements";
import CTABanner from "@/components/CTABanner";
import Highlights from "@/components/Highlights";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Stats from "@/components/Stats";
import PhotoStrip from "@/components/ui/PhotoStrip";
import Reveal from "@/components/ui/Reveal";
import { stacks } from "@/objects";
import { companyPhotos } from "@/photos";

export default async function CompanyPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("about");
  const controls = await getTranslations("controls");

  return (
    <PageMain>
      <PageBanner title={t("history.title")} object={stacks} />
      <Reveal
        first
        className="shell grid gap-8 pt-28 lg:grid-cols-[7fr_5fr] lg:gap-[clamp(3rem,6vw,6rem)] lg:pt-44"
      >
        <p className="enter text-lead text-ink">{t("history.p1")}</p>
        <div
          className="enter space-y-5 text-lg leading-relaxed"
          style={{ "--i": 1 } as CSSProperties}
        >
          <p>{t("history.p2")}</p>
          <p>{t("history.p3")}</p>
          <p>{t("history.p4")}</p>
        </div>
      </Reveal>
      <Stats className="pt-20 lg:pt-28" />
      <div className="pt-20 lg:pt-28">
        <Reveal>
          <div className="enter">
            <PhotoStrip
              photos={companyPhotos}
              label={t("history.title")}
              previousLabel={controls("previous")}
              nextLabel={controls("next")}
              pauseLabel={controls("pause")}
              playLabel={controls("play")}
            />
          </div>
        </Reveal>
      </div>
      <div className="pt-20 lg:pt-32">
        <Highlights />
      </div>
      <div className="pt-28 lg:pt-44">
        <Achievements />
      </div>
      <CTABanner />
    </PageMain>
  );
}
