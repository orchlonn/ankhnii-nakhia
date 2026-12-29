import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CompanyIntro from "@/components/CompanyIntro";
import CTABanner from "@/components/CTABanner";
import Hero from "@/components/Hero";
import PageMain from "@/components/PageMain";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Values from "@/components/Values";
import Reveal from "@/components/ui/Reveal";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("services");

  return (
    <PageMain>
      <Hero />
      <Stats className="pt-22 lg:pt-18" />
      <CompanyIntro />
      <section className="shell pb-28 pt-28 lg:pb-40 lg:pt-[clamp(10rem,14vw,13rem)]">
        <Reveal className="grid gap-4 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-8">
          <h2 className="enter text-title text-ink">{t("title")}</h2>
          <p className="enter max-w-xl text-lg" style={{ "--i": 1 } as CSSProperties}>
            {t("subtitle")}
          </p>
        </Reveal>
        <Services />
      </section>
      <Values />
      <div className="pt-24 lg:pt-36">
        <Partners />
      </div>
      <CTABanner />
    </PageMain>
  );
}
