import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { building } from "@/photos";
import Capsule, { tones } from "./ui/Capsule";
import Reveal from "./ui/Reveal";

/** The company building with a call to get in touch, as the last word of a page. */
export default async function CTABanner() {
  const t = await getTranslations("ctaBanner");

  return (
    <section className="relative isolate overflow-hidden">
      <div className="drift absolute -inset-y-[8%] inset-x-0 -z-1">
        <Image
          src={building}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 64rem) 100vw, 200vw"
          className="object-cover object-[45%_20%]"
        />
      </div>
      <div className="mx-auto max-w-[93rem] px-3 pb-3 pt-72 sm:px-5 sm:pb-5 lg:px-6 lg:pb-6 lg:pt-[27rem]">
        <Reveal>
          <Capsule
            className="@3xl:min-h-72"
            start={{
              className: `${tones.brand} [--from:0_-6rem] @3xl:[--from:-14rem_0] @3xl:flex-1`,
              content: (
                <div className="flex h-full items-center px-8 pb-10 pt-16 text-center @3xl:py-8 @3xl:pl-[13%] @3xl:pr-8 @3xl:text-left">
                  <h2 className="w-full text-title @5xl:text-[clamp(3rem,5vw,4.5rem)]">{t("title")}</h2>
                </div>
              ),
            }}
            end={{
              className: `${tones.sprout} [--from:0_6rem] @3xl:[--from:14rem_0] @3xl:w-[32%]`,
              content: (
                <Link
                  href="/contact"
                  className="flex h-full flex-col items-center justify-center gap-5 px-10 pb-16 pt-9 text-center focus-visible:-outline-offset-8 focus-visible:outline-ink @3xl:items-start @3xl:py-8 @3xl:pl-10 @3xl:pr-14 @3xl:text-left"
                >
                  <span className="leading-normal">{t("description")}</span>
                  <span className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
                    {t("button")}
                    <ArrowRight aria-hidden className="capsule-arrow size-6 shrink-0" />
                  </span>
                </Link>
              ),
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
