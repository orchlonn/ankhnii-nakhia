import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Reveal from "./Reveal";

const years = ["2009", "2013", "2015", "2017", "2021", "2023"] as const;

export default async function Achievements() {
  const t = await getTranslations("about.timeline");

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:px-8">
        <Reveal variant="leaf">
          <div className="leaf relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
            <Image
              src="/About Us/About the company/Our achievements.jpg"
              alt={t("title")}
              fill
              sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">{t("title")}</h2>
          <Reveal variant="group" className="mt-8">
            {years.map((year) => (
              <div
                key={year}
                className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-b border-line py-4 last:border-0 sm:grid-cols-[6rem_1fr]"
              >
                <span className="font-serif text-2xl font-semibold text-pine lining-nums">
                  {year}
                </span>
                <p className="text-lg text-ink">{t(`y${year}`)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
