import { getTranslations, setRequestLocale } from "next-intl/server";
import ServiceDetail from "@/components/ServiceDetail";
import { hospitalPhotos } from "@/photos";

export default async function ChildrenHospitalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("services.childrenHospitalPage");

  return (
    <ServiceDetail
      service="childrenHospital"
      heading={t("heading")}
      text={[t("p1"), t("p2"), t("p3")]}
      photos={hospitalPhotos}
      photoHeight="13rem"
    />
  );
}
