import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import EdgePhoto from "@/components/ui/EdgePhoto";
import Reveal from "@/components/ui/Reveal";
import { clipboard, shelves, stockroom, values } from "@/photos";

const sections = [
  { key: "mission", photo: clipboard, focus: "40% 50%" },
  { key: "vision", photo: stockroom, focus: "75% 30%" },
  { key: "valuesSection", photo: values, focus: "50% 50%" },
] as const;

export default async function MissionValuesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("about");
  const nav = await getTranslations("header.nav.aboutDropdown");

  return (
    <PageMain>
      <PageBanner title={nav("missionValues")} photo={shelves} focus="25% 50%" />
      <div className="py-6 lg:py-12">
        {sections.map(({ key, photo, focus }, i) => (
          <EdgePhoto key={key} photo={photo} focus={focus} side={i % 2 ? "right" : "left"}>
            <Reveal>
              <h2 className="enter text-title text-ink">{t(`${key}.title`)}</h2>
              <p className="enter mt-6 text-intro" style={{ "--i": 1 } as CSSProperties}>
                {t(`${key}.description`)}
              </p>
            </Reveal>
          </EdgePhoto>
        ))}
      </div>
      <CTABanner />
    </PageMain>
  );
}
