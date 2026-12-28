import ServiceDetail from "@/components/ServiceDetail";
import { getTranslations } from "next-intl/server";

const images = [
  "/Our services/hospital/Childrens hospital-1.jpg",
  "/Our services/hospital/Childrens hospital-2.jpg",
  "/Our services/hospital/Childrens hospital-3.jpg",
];

export default async function ChildrenHospitalPage() {
  const t = await getTranslations("services");

  return (
    <ServiceDetail
      title={t("childrenHospital.title")}
      heading={t("childrenHospitalPage.heading")}
      images={images}
    >
      <p>{t("childrenHospitalPage.p1")}</p>
      <p>{t("childrenHospitalPage.p2")}</p>
      <p>{t("childrenHospitalPage.p3")}</p>
    </ServiceDetail>
  );
}
