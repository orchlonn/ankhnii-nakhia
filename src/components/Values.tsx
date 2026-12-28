import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { counter } from "@/photos";
import Reveal from "./ui/Reveal";

const keys = ["quality", "affordability", "reliability"] as const;

/** Three promises beside a photo that stays while they pass, each lit in turn. */
export default async function Values() {
  const t = await getTranslations("values");
  const photos = await getTranslations("photos");

  return (
    <section className="on-dark bg-forest text-white">
      <div className="shell grid gap-14 py-20 lg:grid-cols-[5fr_7fr] lg:gap-24 lg:py-28">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="enter relative h-[26rem] overflow-hidden rounded-full max-sm:mx-6 lg:h-[min(45rem,calc(100svh-9rem))]">
            <Image
              src={counter}
              alt={photos("counter")}
              fill
              placeholder="blur"
              sizes="(min-width: 64rem) 75vw, 170vw"
              className="object-cover object-[48%_0]"
            />
          </div>
        </Reveal>
        <div className="flex flex-col gap-14 lg:gap-0 lg:py-[6vh]">
          {keys.map((key) => (
            <Reveal key={key} className="lg:grid lg:min-h-[52vh] lg:content-center">
              <div className="enter">
                <div className="focus-line">
                  <h2 className="text-title">{t(`${key}.title`)}</h2>
                  <p className="prose-text mt-5 text-dew">{t(`${key}.desc`)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
