import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Reveal from "@/components/Reveal";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

export default async function CeoMessagePage() {
  const t = await getTranslations("about.ceoMessage");

  return (
    <PageMain>
      <PageBanner title={t("title")} image="/Home/Starting photo.png" />
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:px-8">
          <Reveal variant="leaf" className="lg:sticky lg:top-26">
            <div className="leaf relative aspect-[4/5] overflow-hidden">
              <Image
                src="/About Us/CEO message.png"
                alt={t("name")}
                fill
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="max-w-prose space-y-5 text-lg leading-[1.8]">
              <p className="font-serif text-2xl leading-relaxed text-ink">{t("p1")}</p>
              <p>{t("p2")}</p>
              <p>{t("p3")}</p>
              <p>{t("p4")}</p>
              <p>{t("p5")}</p>
            </div>
            <p className="mt-10 font-serif text-2xl font-semibold text-ink">{t("name")}</p>
            <p className="mt-1">{t("position")}</p>
          </Reveal>
        </div>
      </section>
    </PageMain>
  );
}
