import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { beadAmber, beadLime, beadWhite, tabletBlank } from "@/objects";
import CTABanner from "./CTABanner";
import Object3d from "./ui/Object3d";
import Reveal from "./ui/Reveal";

const policies = [
  "rightFit",
  "fairEvaluation",
  "resultBasedReward",
  "continuousGrowth",
  "teamCulture",
] as const;

const reasons = [
  { key: "resultBasedReward", bead: beadLime },
  { key: "careerMobility", bead: beadWhite },
  { key: "equalOpportunity", bead: beadAmber },
  { key: "competitiveSalary", bead: beadWhite },
  { key: "workEnvironment", bead: beadAmber },
  { key: "friendlyTeam", bead: beadLime },
] as const;

const steps = [
  "jobPosting",
  "applicationReceive",
  "screening",
  "initialInterview",
  "followUpInterview",
  "hiring",
] as const;

export default async function HR() {
  const t = await getTranslations("hr");

  return (
    <>
      <section className="shell grid gap-10 pb-28 pt-28 lg:grid-cols-[5fr_7fr] lg:gap-[clamp(4rem,8vw,8rem)] lg:pb-40 lg:pt-44">
        <Reveal first className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="enter text-title text-ink">{t("policy.title")}</h2>
          <p
            className="enter mt-6 max-w-md text-lg leading-relaxed"
            style={{ "--i": 1 } as CSSProperties}
          >
            {t("policy.subtitle")}
          </p>
        </Reveal>
        <Reveal first>
          <dl>
            {policies.map((key, i) => (
              <div
                key={key}
                className="enter border-t border-line py-7 first:border-t-0 first:pt-0 lg:py-9"
                style={{ "--i": i } as CSSProperties}
              >
                <dt className="text-heading text-ink">{t(`policy.${key}.title`)}</dt>
                <dd className="mt-3 max-w-2xl text-lg leading-relaxed">
                  {t(`policy.${key}.desc`)}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <div className="px-(--frame)">
        <section className="night on-dark panel-shell rounded-panel py-16 text-white lg:py-[clamp(4rem,7vw,7rem)]">
          <Reveal>
            <h2 className="enter text-title">{t("whyUs.title")}</h2>
            <p className="enter mt-4 text-lg text-haze" style={{ "--i": 1 } as CSSProperties}>
              {t("whyUs.subtitle")}
            </p>
            <ul className="mt-10 grid gap-x-10 gap-y-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-10">
              {reasons.map(({ key, bead }, i) => (
                <li
                  key={key}
                  className="enter flex items-center gap-4 text-xl font-medium leading-snug tracking-[-0.02em] lg:text-2xl"
                  style={{ "--i": i + 1 } as CSSProperties}
                >
                  <Object3d src={bead} sizes="48px" className="size-10 lg:size-12" />
                  {t(`whyUs.${key}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>

      <section className="shell pt-28 lg:pt-40">
        <Reveal>
          <h2 className="enter text-title text-ink">{t("recruitment.title")}</h2>
          <p
            className="enter mt-5 max-w-2xl text-lg leading-relaxed"
            style={{ "--i": 1 } as CSSProperties}
          >
            {t("recruitment.subtitle")}
          </p>
        </Reveal>
        <Reveal className="mt-10 lg:mt-14">
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
            {steps.map((key, i) => (
              <li key={key} className="enter" style={{ "--i": i } as CSSProperties}>
                <div
                  aria-hidden
                  className="pop relative -ml-6 grid size-36 place-items-center"
                  style={{ "--i": i + 1 } as CSSProperties}
                >
                  <Object3d
                    src={tabletBlank}
                    sizes="9rem"
                    className="absolute inset-0 size-full object-contain"
                  />
                  <span className="relative -mt-4 text-[2.5rem] font-semibold tracking-[-0.04em] text-deep tabular-nums">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-1 text-heading text-ink">{t(`recruitment.${key}.title`)}</h3>
                <p className="mt-2 max-w-sm leading-relaxed">{t(`recruitment.${key}.desc`)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
      <CTABanner
        title={t("cta.title")}
        description={t("cta.description")}
        action={{ label: t("cta.button"), href: "#" }}
      />
    </>
  );
}
