import type { CSSProperties } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { awards } from "@/photos";
import Reveal from "./ui/Reveal";

const years = ["2009", "2013", "2015", "2017", "2021", "2023"] as const;

export default async function Achievements() {
  const t = await getTranslations("about.timeline");

  return (
    <section className="shell grid items-center gap-12 py-16 lg:grid-cols-[5fr_7fr] lg:gap-24 lg:py-28">
      <Reveal className="mx-auto w-full max-w-md">
        <div className="enter relative aspect-[4/6.4] overflow-hidden rounded-full max-sm:mx-8">
          <Image
            src={awards}
            alt={t("title")}
            fill
            placeholder="blur"
            sizes="(min-width: 64rem) 30vw, 90vw"
            className="object-cover"
          />
        </div>
      </Reveal>
      <Reveal>
        <h2 className="enter text-title text-ink">{t("title")}</h2>
        <ol className="mt-6 lg:mt-10">
          {years.map((year, i) => (
            <li
              key={year}
              className="enter grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-line py-4 sm:grid-cols-[10rem_1fr] lg:py-5"
              style={{ "--i": i + 1 } as CSSProperties}
            >
              <span className="text-heading text-brand">{year}</span>
              <span className="text-lg leading-snug text-ink">{t(`y${year}`)}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
