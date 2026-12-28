import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import CompanyIntro from "@/components/CompanyIntro";
import Values from "@/components/Values";
import Partners from "@/components/Partners";
import CTABanner from "@/components/CTABanner";
import PageMain from "@/components/PageMain";

export default function Home() {
  return (
    <PageMain>
      <Hero />
      <Stats />
      <CompanyIntro />
      <Values />
      <Partners />
      <CTABanner />
    </PageMain>
  );
}
