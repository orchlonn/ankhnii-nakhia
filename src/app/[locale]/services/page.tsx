import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Services from "@/components/Services";
import { getTranslations } from "next-intl/server";

export default async function ServicesPage() {
  const t = await getTranslations("services");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} />
      <Services />
    </PageMain>
  );
}
