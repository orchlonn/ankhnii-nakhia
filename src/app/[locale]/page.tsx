import { getTranslations, setRequestLocale } from "next-intl/server";
import CeoQuote from "@/components/CeoQuote";
import CompanyIntro from "@/components/CompanyIntro";
import CTABanner from "@/components/CTABanner";
import Hero from "@/components/Hero";
import PageMain from "@/components/PageMain";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Values from "@/components/Values";
import Reveal from "@/components/ui/Reveal";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("services");

  return (
    <PageMain>
      <Hero />
      <CompanyIntro />
      <section className="shell pb-20 lg:pb-32">
        <Reveal>
          <h2 className="enter mb-8 text-title text-ink lg:mb-12">{t("title")}</h2>
        </Reveal>
        <Services />
      </section>
      <Values />
      <CeoQuote />
      <Partners />
      <CTABanner />
    </PageMain>
  );
}
