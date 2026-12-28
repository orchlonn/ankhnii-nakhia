import { getTranslations, setRequestLocale } from "next-intl/server";
import About from "@/components/About";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { sprout } from "@/objects";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("header.nav");

  return (
    <PageMain>
      <PageBanner title={t("about")} object={sprout} />
      <About />
    </PageMain>
  );
}
