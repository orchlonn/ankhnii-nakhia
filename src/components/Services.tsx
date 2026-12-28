/// <reference types="react/canary" />
import { ViewTransition } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { services, type ServiceKey } from "./services-data";
import Capsule, { tones } from "./ui/Capsule";
import Reveal from "./ui/Reveal";

/** The services as capsules: half words, half photo. Each opens its own page. */
export default async function Services({ except }: { except?: ServiceKey }) {
  const t = await getTranslations("services");

  return (
    <div className="grid gap-4 lg:gap-6">
      {services
        .filter((service) => service.key !== except)
        .map(({ key, href, photo, focus, tone, arrow }, i) => {
          const words = {
            className: `${tones[tone]} @3xl:flex-1`,
            content: (
              <div
                className={`flex h-full flex-col items-center gap-6 px-8 text-center @3xl:flex-row @3xl:justify-between @3xl:gap-10 @3xl:py-0 @3xl:text-left ${
                  i % 2
                    ? "pb-12 pt-9 @3xl:pl-[8%] @3xl:pr-12"
                    : "pb-9 pt-16 @3xl:pl-[16%] @3xl:pr-8"
                }`}
              >
                <div className="max-w-[30rem]">
                  <h3 className="text-heading">
                    <Link
                      href={href}
                      className="after:absolute after:inset-0 after:z-1 after:content-[''] focus-visible:outline-none"
                    >
                      {t(`${key}.title`)}
                    </Link>
                  </h3>
                  <p className="mt-4 leading-relaxed">{t(`${key}.desc`)}</p>
                </div>
                <span
                  aria-hidden
                  className={`capsule-arrow grid size-16 shrink-0 place-items-center rounded-full ${arrow}`}
                >
                  <ArrowRight className="size-6" strokeWidth={1.75} />
                </span>
              </div>
            ),
          };
          const picture = {
            className: "h-60 @3xl:h-auto @3xl:w-[41%]",
            content: (
              <ViewTransition name={`photo-${key}`} share="photo" default="none">
                <div className="absolute inset-0">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(min-width: 64rem) 50vw, 90vw"
                    className="object-cover"
                    style={{ objectPosition: focus }}
                  />
                </div>
              </ViewTransition>
            ),
          };

          return (
            <Reveal key={key}>
              <Capsule
                className="relative rounded-[11rem] has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-brand @3xl:h-[20.5rem] @3xl:rounded-full"
                start={i % 2 ? picture : words}
                end={i % 2 ? words : picture}
              />
            </Reveal>
          );
        })}
    </div>
  );
}
