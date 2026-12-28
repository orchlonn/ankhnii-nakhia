import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Achievements from "@/components/Achievements";
import Highlights from "@/components/Highlights";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

const photos = [
  "/About Us/About the company/Company introduction photo -1.JPG",
  "/About Us/About the company/Company introduction photo -2.jpg",
  "/About Us/About the company/Company introduction photo -4.JPG",
  "/About Us/About the company/Company introduction photo -5.JPG",
];

export default async function CompanyPage() {
  const t = await getTranslations("about");

  return (
    <PageMain>
      <PageBanner title={t("history.title")} image="/Home/Starting photo.png" />
      <section className="bg-white pt-16 sm:pt-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16 lg:px-8">
          <Reveal>
            <div className="max-w-prose space-y-5 text-lg leading-[1.8]">
              <p className="font-serif text-2xl leading-relaxed text-ink">{t("history.p1")}</p>
              <p>{t("history.p2")}</p>
              <p>{t("history.p3")}</p>
              <p>{t("history.p4")}</p>
            </div>
          </Reveal>
          <Highlights />
        </div>
      </section>
      <Stats />
      <section className="bg-mist py-14 sm:py-20">
        <Reveal
          variant="group"
          className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:gap-6 sm:px-6 lg:grid-cols-4 lg:px-8"
        >
          {photos.map((src, i) => (
            <div key={src} className="leaf-sm relative aspect-[4/3] overflow-hidden">
              <Image
                src={src}
                alt={`${t("history.title")} ${i + 1}`}
                fill
                sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </Reveal>
      </section>
      <Achievements />
    </PageMain>
  );
}
