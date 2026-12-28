import ServiceDetail from "@/components/ServiceDetail";
import { getTranslations } from "next-intl/server";

const images = [
  "/Our services/distribution/Pharmaceutical Distribution Center-1.JPG",
  "/Our services/distribution/Pharmaceutical Distribution Center-2.jpg",
  "/Our services/distribution/Pharmaceutical Distribution Center-3.JPG",
  "/Our services/distribution/Pharmaceutical Distribution Center-4.jpg",
];

export default async function DistributionPage() {
  const t = await getTranslations("services");

  return (
    <ServiceDetail
      title={t("distributionCenter.title")}
      heading={t("distributionPage.heading")}
      banner="/Our services/distribution/Pharmaceutical Distribution Center-3.JPG"
      images={images}
    >
      <p>{t("distributionPage.p1")}</p>
      <p>{t("distributionPage.p2")}</p>
      <p>
        <strong className="font-medium text-ink">{t("distributionPage.goalTitle")}</strong>{" "}
        {t("distributionPage.goalText")}
      </p>
      <p>
        <strong className="font-medium text-ink">{t("distributionPage.objectiveTitle")}</strong>{" "}
        {t("distributionPage.objectiveText")}
      </p>
    </ServiceDetail>
  );
}
