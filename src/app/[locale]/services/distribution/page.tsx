import { getTranslations, setRequestLocale } from "next-intl/server";
import ServiceDetail from "@/components/ServiceDetail";
import { distributionPhotos } from "@/photos";

export default async function DistributionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("services.distributionPage");

  return (
    <ServiceDetail
      service="distributionCenter"
      heading={t("heading")}
      text={[t("p1"), t("p2")]}
      goals={[
        { title: t("goalTitle"), text: t("goalText") },
        { title: t("objectiveTitle"), text: t("objectiveText") },
      ]}
      photos={distributionPhotos}
    />
  );
}
