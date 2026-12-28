import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { healthDayPhotos } from "@/photos";
import Achievements from "./Achievements";
import CeoQuote from "./CeoQuote";
import CTABanner from "./CTABanner";
import Highlights from "./Highlights";
import Partners from "./Partners";
import StatPills from "./StatPills";
import Capsule, { tones } from "./ui/Capsule";
import EdgePhoto from "./ui/EdgePhoto";
import Reveal from "./ui/Reveal";

const values = ["quality", "reliability", "responsibility", "accessibility"] as const;

/** An overview: each part gives the gist and links to its own page. */
export default async function About() {
  const t = await getTranslations("about");
  const nav = await getTranslations("header.nav.aboutDropdown");
  const photos = await getTranslations("photos");

  return (
    <>
      <section className="shell py-16 lg:py-28">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-20">
          <h2 className="enter text-title text-ink">
            {t("heroTitle")} {t("heroHighlight")}
          </h2>
          <div className="enter" style={{ "--i": 1 } as CSSProperties}>
            <p className="text-intro text-ink">{t("heroDescription")}</p>
            <Link href="/about/company" className="btn btn-brand mt-8">
              {nav("company")}
              <ArrowRight aria-hidden className="arrow size-5" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-14 lg:mt-24">
          <StatPills inRow />
        </div>
        <Highlights className="mt-14 lg:mt-24" />
      </section>

      <CeoQuote />

      <section className="shell py-12 lg:py-20">
        <Reveal>
          <Capsule
            className="@2xl:min-h-[25rem]"
            start={{
              className: `${tones.brand} grid content-center px-8 pb-12 pt-16 text-center @2xl:w-1/2 @2xl:py-10 @2xl:pl-[10%] @2xl:pr-8 @4xl:pl-[8%] @4xl:pr-10 @2xl:text-left`,
              content: (
                <>
                  <h2 className="text-heading">{t("mission.title")}</h2>
                  <p className="mt-4 text-lg leading-relaxed @2xl:text-base @4xl:text-lg">
                    {t("mission.description")}
                  </p>
                </>
              ),
            }}
            end={{
              className: `${tones.sprout} grid content-center px-8 pb-20 pt-12 text-center @2xl:w-1/2 @2xl:py-10 @2xl:pl-12 @2xl:pr-[7%] @2xl:text-left`,
              content: (
                <>
                  <h2 className="text-heading">{t("vision.title")}</h2>
                  <p className="mt-4 text-lg leading-relaxed @2xl:text-base @4xl:text-lg">
                    {t("vision.description")}
                  </p>
                </>
              ),
            }}
          />
        </Reveal>
        <Reveal className="mt-14 grid gap-8 lg:mt-24 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="enter">
            <h2 className="text-title text-ink">{t("values.title")}</h2>
            <p className="prose-text mt-5">{t("values.subtitle")}</p>
            <Link href="/about/mission-values" className="btn btn-sky mt-8">
              {nav("missionValues")}
              <ArrowRight aria-hidden className="arrow size-5" />
            </Link>
          </div>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {values.map((key, i) => (
              <div key={key} className="enter" style={{ "--i": i + 1 } as CSSProperties}>
                <dt className="text-heading text-ink">{t(`values.${key}.title`)}</dt>
                <dd className="mt-3 leading-relaxed">{t(`values.${key}.desc`)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <Achievements />
      <Partners />

      <EdgePhoto side="right" photo={healthDayPhotos[0]} alt={photos("healthDay")} focus="50% 60%">
        <Reveal>
          <h2 className="enter text-title text-ink">{t("socialResponsibility.title")}</h2>
          <div className="enter" style={{ "--i": 1 } as CSSProperties}>
            <p className="prose-text mt-6">{t("socialResponsibility.p1")}</p>
            <Link href="/about/social-responsibility" className="btn btn-sky mt-8">
              {nav("socialResponsibility")}
              <ArrowRight aria-hidden className="arrow size-5" />
            </Link>
          </div>
        </Reveal>
      </EdgePhoto>

      <CTABanner />
    </>
  );
}
