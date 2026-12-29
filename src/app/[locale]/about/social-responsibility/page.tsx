import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import PhotoStrip from "@/components/ui/PhotoStrip";
import Reveal from "@/components/ui/Reveal";
import { balloons } from "@/objects";
import { conferencePhotos, healthDayPhotos, paradePhotos } from "@/photos";

const chapters = [
  { text: ["p1", "p1b"], photos: conferencePhotos },
  { text: ["p2"], photos: healthDayPhotos },
  { text: ["p3"], photos: paradePhotos },
] as const;

export default async function SocialResponsibilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("about.socialResponsibility");
  const controls = await getTranslations("controls");

  return (
    <PageMain>
      <PageBanner title={t("title")} object={balloons} />
      <div className="space-y-24 pt-28 lg:space-y-36 lg:pt-44">
        {chapters.map(({ text, photos }, chapter) => (
          <section key={text[0]}>
            <Reveal
              first={chapter === 0}
              className="shell grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-[clamp(3rem,6vw,6rem)]"
            >
              {text.map((key, i) => (
                <p
                  key={key}
                  className={`enter ${i ? "text-lg leading-relaxed" : "text-[clamp(1.25rem,1.75vw,1.5rem)] font-medium leading-normal tracking-[-0.015em] text-ink"}`}
                  style={{ "--i": i } as CSSProperties}
                >
                  {t(key)}
                </p>
              ))}
            </Reveal>
            <Reveal className="mt-10 lg:mt-14">
              <div className="enter">
                <PhotoStrip
                  photos={[...photos]}
                  label={t("title")}
                  previousLabel={controls("previous")}
                  nextLabel={controls("next")}
                  pauseLabel={controls("pause")}
                  playLabel={controls("play")}
                />
              </div>
            </Reveal>
          </section>
        ))}
      </div>
      <CTABanner />
    </PageMain>
  );
}
