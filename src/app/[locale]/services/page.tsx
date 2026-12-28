import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Services from "@/components/Services";
import { shelves } from "@/photos";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("services");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} photo={shelves} focus="25% 50%" />
      <div className="shell py-16 lg:py-24">
        <Services heading="h2" />
      </div>
      <CTABanner />
    </PageMain>
  );
}
