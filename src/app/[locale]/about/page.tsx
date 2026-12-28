import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import About from "@/components/About";
import { getTranslations } from "next-intl/server";

export default async function AboutPage() {
  const t = await getTranslations("header");

  return (
    <PageMain>
      <PageBanner
        title={t("nav.about")}
        image="/About Us/About the company/Company introduction photo -5.JPG"
      />
      <About />
    </PageMain>
  );
}
