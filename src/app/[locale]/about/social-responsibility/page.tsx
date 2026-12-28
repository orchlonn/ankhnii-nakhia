import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import PhotoStrip from "@/components/ui/PhotoStrip";
import Reveal from "@/components/ui/Reveal";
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
  const photos = await getTranslations("photos");

  return (
    <PageMain>
      <PageBanner
        title={t("title")}
        photo={healthDayPhotos[0]}
        photoAlt={photos("healthDay")}
        focus="50% 60%"
      />
      <div className="space-y-20 py-16 lg:space-y-32 lg:py-28">
        {chapters.map(({ text, photos }) => (
          <section key={text[0]}>
            <Reveal className="shell grid gap-6 lg:grid-cols-[7fr_5fr] lg:gap-20">
              {text.map((key, i) => (
                <p
                  key={key}
                  className={`enter ${i ? "prose-text" : "text-intro text-ink"}`}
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
