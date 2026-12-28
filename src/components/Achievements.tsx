import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { tabletWhite } from "@/objects";
import { awards } from "@/photos";
import Object3d from "./ui/Object3d";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";

const years = ["2009", "2013", "2015", "2017", "2021", "2023"] as const;

export default async function Achievements() {
  const t = await getTranslations("about.timeline");

  return (
    <section className="shell grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-[clamp(4rem,8vw,8rem)]">
      <Reveal className="relative">
        <div className="enter relative aspect-4/5 overflow-clip rounded-panel">
          <Photo
            src={awards}
            alt={t("title")}
            fill
            sizes="(min-width: 64rem) 38vw, 100vw"
            className="pan object-cover"
          />
        </div>
        <div aria-hidden className="absolute -right-2 -top-10 w-28 lg:-right-14 lg:-top-14 lg:w-44">
          <Object3d src={tabletWhite} sizes="11rem" className="turn h-auto w-full" />
        </div>
      </Reveal>
      <Reveal>
        <h2 className="enter text-title text-ink">{t("title")}</h2>
        <ol className="mt-6 lg:mt-10">
          {years.map((year, i) => (
            <li
              key={year}
              className="enter grid grid-cols-[6rem_1fr] items-baseline gap-4 border-t border-line py-4.5 sm:grid-cols-[9rem_1fr] lg:py-5.5"
              style={{ "--i": i + 1 } as CSSProperties}
            >
              <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.045em] text-deep tabular-nums lg:text-[2.25rem]">
                {year}
              </span>
              <span className="text-lg leading-snug text-ink">{t(`y${year}`)}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
