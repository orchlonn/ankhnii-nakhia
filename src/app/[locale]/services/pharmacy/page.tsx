import { getTranslations, setRequestLocale } from "next-intl/server";
import ServiceDetail from "@/components/ServiceDetail";
import { pharmacyPhotos } from "@/photos";

export default async function PharmacyPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("services.pharmacyPage");

  return (
    <ServiceDetail
      service="pharmacy"
      heading={t("heading")}
      text={[t("p1"), t("p2")]}
      goals={[{ title: t("goalTitle"), text: t("goalText") }]}
      photos={pharmacyPhotos}
      photoHeight="15rem"
    />
  );
}
