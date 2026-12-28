import {
  Award,
  Briefcase,
  Building2,
  DollarSign,
  GraduationCap,
  Heart,
  Scale,
  Smile,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import Reveal from "./Reveal";

const policies = [
  { icon: Target, key: "rightFit" },
  { icon: Scale, key: "fairEvaluation" },
  { icon: TrendingUp, key: "resultBasedReward" },
  { icon: GraduationCap, key: "continuousGrowth" },
  { icon: Heart, key: "teamCulture" },
] as const;

const whyUs = [
  { icon: Award, key: "resultBasedReward" },
  { icon: Briefcase, key: "careerMobility" },
  { icon: Users, key: "equalOpportunity" },
  { icon: DollarSign, key: "competitiveSalary" },
  { icon: Building2, key: "workEnvironment" },
  { icon: Smile, key: "friendlyTeam" },
] as const;

const steps = [
  "jobPosting",
  "applicationReceive",
  "screening",
  "initialInterview",
  "followUpInterview",
  "hiring",
] as const;

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const heading = "font-serif text-3xl font-bold leading-tight sm:text-4xl";

export default async function HR() {
  const t = await getTranslations("hr");

  return (
    <div id="hr">
      <section className="bg-white py-16 sm:py-24">
        <div className={container}>
          <Reveal className="max-w-3xl">
            <h2 className={`${heading} text-ink`}>{t("policy.title")}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t("policy.subtitle")}</p>
          </Reveal>
          <Reveal variant="group" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16">
            {policies.map(({ icon: Icon, key }) => (
              <div key={key}>
                <Icon className="size-8 text-pine" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                  {t(`policy.${key}.title`)}
                </h3>
                <p className="mt-2 leading-relaxed">{t(`policy.${key}.desc`)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-forest py-16 text-white sm:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16`}>
          <Reveal>
            <h2 className={heading}>{t("whyUs.title")}</h2>
            <p className="mt-4 text-lg text-white/80">{t("whyUs.subtitle")}</p>
          </Reveal>
          <Reveal variant="group" className="grid gap-x-10 sm:grid-cols-2">
            {whyUs.map(({ icon: Icon, key }) => (
              <div key={key} className="flex items-center gap-4 border-b border-white/15 py-5">
                <Icon className="size-6 shrink-0 text-leaf-soft" strokeWidth={1.5} aria-hidden />
                <span className="leading-snug">{t(`whyUs.${key}`)}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className={container}>
          <Reveal className="max-w-3xl">
            <h2 className={`${heading} text-ink`}>{t("recruitment.title")}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t("recruitment.subtitle")}</p>
          </Reveal>
          <Reveal variant="group" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16">
            {steps.map((key, i) => (
              <div key={key} className="flex gap-5">
                <span className="font-serif text-4xl font-semibold text-pine lining-nums">{i + 1}</span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {t(`recruitment.${key}.title`)}
                  </h3>
                  <p className="mt-2 leading-relaxed">{t(`recruitment.${key}.desc`)}</p>
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-16">
            <div className="leaf on-dark flex flex-col items-start justify-between gap-6 bg-pine px-8 py-12 text-white sm:flex-row sm:items-center sm:px-14">
              <div>
                <h2 className="font-serif text-2xl font-bold sm:text-3xl">{t("cta.title")}</h2>
                <p className="mt-2 text-white/90">{t("cta.description")}</p>
              </div>
              <a href="#" className="btn btn-light shrink-0">
                {t("cta.button")}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
