import { getTranslations, setRequestLocale } from "next-intl/server";
import HR from "@/components/HR";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { companyPhotos } from "@/photos";

export default async function HRPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("hr");

  return (
    <PageMain>
      <PageBanner
        title={`${t("heroTitle")} ${t("heroHighlight")}`}
        subtitle={t("heroDescription")}
        photo={companyPhotos[1]}
        focus="50% 55%"
      />
      <HR />
    </PageMain>
  );
}
