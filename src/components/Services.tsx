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
export default async function Services({
  except,
  heading: Heading = "h3",
}: {
  except?: ServiceKey;
  heading?: "h2" | "h3";
}) {
  const t = await getTranslations("services");

  return (
    <div className="grid gap-4 lg:gap-6">
      {services
        .filter((service) => service.key !== except)
        .map(({ key, href, photo, focus, tone, arrow }, i) => {
          const words = {
            className: `${tones[tone]} @2xl:flex-1`,
            content: (
              <div
                className={`flex h-full flex-col items-center gap-6 px-8 text-center @2xl:flex-row @2xl:justify-between @2xl:gap-10 @2xl:py-0 @2xl:text-left ${
                  i % 2
                    ? "pb-12 pt-9 @2xl:pl-[8%] @2xl:pr-12"
                    : "pb-9 pt-16 @2xl:pl-[16%] @2xl:pr-8"
                }`}
              >
                <div className="max-w-[30rem]">
                  <Heading className="text-heading">
                    <Link href={href} className="focus-visible:outline-none">
                      {t(`${key}.title`)}
                    </Link>
                  </Heading>
                  <p className="mt-4 leading-relaxed">{t(`${key}.desc`)}</p>
                </div>
                <span
                  aria-hidden
                  className={`capsule-arrow grid size-16 shrink-0 place-items-center rounded-full @2xl:hidden @4xl:grid ${arrow}`}
                >
                  <ArrowRight className="size-6" strokeWidth={1.75} />
                </span>
              </div>
            ),
          };
          const picture = {
            className: "h-60 @2xl:h-auto @2xl:w-[41%]",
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
                className="relative rounded-[11rem] has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-brand @2xl:h-[20.5rem] @2xl:rounded-full"
                start={i % 2 ? picture : words}
                end={i % 2 ? words : picture}
              >
                {/* The title is the real link. This lets a click land anywhere. */}
                <Link
                  href={href}
                  aria-hidden
                  tabIndex={-1}
                  className="absolute inset-0 z-1 rounded-[inherit]"
                />
              </Capsule>
            </Reveal>
          );
        })}
    </div>
  );
}
