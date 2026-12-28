import { getTranslations, setRequestLocale } from "next-intl/server";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Capsule, { tones } from "@/components/ui/Capsule";
import Reveal from "@/components/ui/Reveal";
import { conferencePhotos } from "@/photos";

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("news");

  return (
    <PageMain>
      <PageBanner
        title={t("badge")}
        subtitle={t("heroDescription")}
        photo={conferencePhotos[0]}
        focus="50% 55%"
      />
      <Reveal className="shell py-16 lg:py-28">
        <Capsule
          className="@2xl:min-h-72"
          start={{
            className: `${tones.brand} grid items-center px-8 pb-10 pt-16 text-center @2xl:w-1/2 @2xl:py-8 @2xl:pl-[10%] @2xl:text-left`,
            content: <h2 className="text-title">{t("comingSoon")}</h2>,
          }}
          end={{
            className: `${tones.skyDeep} grid items-center px-8 pb-16 pt-10 text-center @2xl:w-1/2 @2xl:py-8 @2xl:pl-12 @2xl:pr-[8%] @2xl:text-left`,
            content: <p className="text-intro">{t("comingSoonDesc")}</p>,
          }}
        />
      </Reveal>
    </PageMain>
  );
}
