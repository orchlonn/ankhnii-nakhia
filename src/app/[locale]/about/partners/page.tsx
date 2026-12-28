import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { PartnerGrid } from "@/components/Partners";
import { getTranslations } from "next-intl/server";

export default async function PartnersPage() {
  const t = await getTranslations("partners");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} />
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PartnerGrid />
        </div>
      </section>
    </PageMain>
  );
}
