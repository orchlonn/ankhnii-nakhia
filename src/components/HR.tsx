import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Capsule, { tones } from "./ui/Capsule";
import Reveal from "./ui/Reveal";

const policies = [
  "rightFit",
  "fairEvaluation",
  "resultBasedReward",
  "continuousGrowth",
  "teamCulture",
] as const;

const reasons = [
  { key: "resultBasedReward", tone: "brand" },
  { key: "careerMobility", tone: "sprout" },
  { key: "equalOpportunity", tone: "skyDeep" },
  { key: "competitiveSalary", tone: "sprout" },
  { key: "workEnvironment", tone: "sky" },
  { key: "friendlyTeam", tone: "brand" },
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
      <section className="shell grid gap-12 py-16 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-28">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="enter text-title text-ink">{t("policy.title")}</h2>
          <p className="enter mt-6 text-intro" style={{ "--i": 1 } as CSSProperties}>
            {t("policy.subtitle")}
          </p>
        </Reveal>
        <Reveal>
          <dl>
            {policies.map((key, i) => (
              <div
                key={key}
                className="enter border-t border-line py-7 last:border-b lg:py-9"
                style={{ "--i": i } as CSSProperties}
              >
                <dt className="text-heading text-ink">{t(`policy.${key}.title`)}</dt>
                <dd className="prose-text mt-3">{t(`policy.${key}.desc`)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="on-dark bg-forest py-20 text-white lg:py-28">
        <Reveal className="shell">
          <h2 className="enter text-title">{t("whyUs.title")}</h2>
          <p className="enter mt-4 text-intro text-dew" style={{ "--i": 1 } as CSSProperties}>
            {t("whyUs.subtitle")}
          </p>
          <ul className="mt-10 flex flex-wrap gap-3 lg:mt-14 lg:gap-4">
            {reasons.map(({ key, tone }, i) => (
              <li
                key={key}
                className={`enter flex min-h-20 items-center rounded-full px-8 py-4 text-lg font-medium leading-snug [--from:50vw_0] lg:min-h-28 lg:px-12 lg:text-2xl lg:tracking-tight ${tones[tone]}`}
                style={{ "--i": i } as CSSProperties}
              >
                {t(`whyUs.${key}`)}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="shell py-16 lg:py-28">
        <Reveal>
          <h2 className="enter text-title text-ink">{t("recruitment.title")}</h2>
          <p className="enter mt-6 max-w-2xl text-intro" style={{ "--i": 1 } as CSSProperties}>
            {t("recruitment.subtitle")}
          </p>
        </Reveal>
        <Reveal className="mt-12 lg:mt-16">
          <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {steps.map((key, i) => (
              <li key={key} className="enter" style={{ "--i": i } as CSSProperties}>
                <span
                  aria-hidden
                  className="grid size-16 place-items-center rounded-full bg-sky-deep text-2xl font-semibold text-ink"
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 text-heading text-ink">{t(`recruitment.${key}.title`)}</h3>
                <p className="mt-3 max-w-sm text-lg leading-relaxed">{t(`recruitment.${key}.desc`)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal className="mt-16 lg:mt-24">
          <Capsule
            className="@3xl:min-h-64"
            start={{
              className: `${tones.brand} grid content-center px-8 pb-10 pt-16 text-center @3xl:flex-1 @3xl:py-8 @3xl:pl-[10%] @3xl:text-left`,
              content: (
                <>
                  <h2 className="text-heading">{t("cta.title")}</h2>
                  <p className="mt-3 text-lg">{t("cta.description")}</p>
                </>
              ),
            }}
            end={{
              className: `${tones.sprout} @3xl:w-[36%]`,
              content: (
                <a
                  href="#"
                  className="flex h-full items-center justify-center gap-3 px-8 pb-16 pt-10 text-xl font-semibold focus-visible:-outline-offset-8 focus-visible:outline-ink @3xl:py-8 @3xl:pr-14"
                >
                  <span className="max-w-52 text-center text-balance @3xl:max-w-none @3xl:text-left">
                    {t("cta.button")}
                  </span>
                  <ArrowRight aria-hidden className="capsule-arrow size-6 shrink-0" />
                </a>
              ),
            }}
          />
        </Reveal>
      </section>
    </>
  );
}
