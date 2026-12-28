import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import NotchedPhoto from "@/components/ui/NotchedPhoto";
import { capsuleLime, capsuleTeal, compass, softgel } from "@/objects";
import { clipboard, shelves, stockroom } from "@/photos";

const sections = [
  { key: "mission", photo: clipboard, focus: "30% 50%", object: capsuleTeal },
  { key: "vision", photo: stockroom, focus: "70% 40%", object: capsuleLime },
  { key: "valuesSection", photo: shelves, focus: "30% 50%", object: softgel },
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
      <PageBanner title={nav("missionValues")} object={compass} />
      <div className="shell grid gap-28 pt-28 lg:gap-44 lg:pb-14 lg:pt-44">
        {sections.map(({ key, photo, focus, object }, i) => (
          <section key={key}>
            <NotchedPhoto
              photo={photo}
              focus={focus}
              object={object}
              side={i % 2 ? "left" : "right"}
            >
              <h2 className="enter text-title text-ink">{t(`${key}.title`)}</h2>
              <p
                className="enter mt-6 max-w-xl text-lg leading-relaxed"
                style={{ "--i": 1 } as CSSProperties}
              >
                {t(`${key}.description`)}
              </p>
            </NotchedPhoto>
          </section>
        ))}
      </div>
      <CTABanner />
    </PageMain>
  );
}
