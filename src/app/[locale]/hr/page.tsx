import HR from "@/components/HR";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { getTranslations } from "next-intl/server";

export default async function HRPage() {
  const t = await getTranslations("hr");

  return (
    <PageMain>
      <PageBanner
        title={`${t("heroTitle")} ${t("heroHighlight")}`}
        subtitle={t("heroDescription")}
        image="/About Us/About the company/Company introduction photo -4.JPG"
      />
      <HR />
    </PageMain>
  );
}
