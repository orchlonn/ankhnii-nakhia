import ServiceDetail from "@/components/ServiceDetail";
import { getTranslations } from "next-intl/server";

const images = [
  "/Our services/pharmacy/Pharmacy-1.JPG",
  "/Our services/pharmacy/Pharmacy-2.jpg",
  "/Our services/pharmacy/Pharmacy-3.jpg",
  "/Our services/pharmacy/Pharmacy-4.jpg",
  "/Our services/pharmacy/Pharmacy-5.jpg",
  "/Our services/pharmacy/Pharmacy-6.jpg",
  "/Our services/pharmacy/Pharmacy-7.jpg",
  "/Our services/pharmacy/Pharmacy-8.jpg",
  "/Our services/pharmacy/Pharmacy-9.jpg",
];

export default async function PharmacyPage() {
  const t = await getTranslations("services");

  return (
    <ServiceDetail
      title={t("pharmacy.title")}
      heading={t("pharmacyPage.heading")}
      banner="/Our services/pharmacy/Pharmacy-1.JPG"
      images={images}
    >
      <p>{t("pharmacyPage.p1")}</p>
      <p>{t("pharmacyPage.p2")}</p>
      <p>
        <strong className="font-medium text-ink">{t("pharmacyPage.goalTitle")}</strong>{" "}
        {t("pharmacyPage.goalText")}
      </p>
    </ServiceDetail>
  );
}
