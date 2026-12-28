import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Contact from "@/components/Contact";
import { getTranslations } from "next-intl/server";

export default async function ContactPage() {
  const t = await getTranslations("contact");

  return (
    <PageMain>
      <PageBanner
        title={t("title")}
        subtitle={t("subtitle")}
        image="/Home/About us in home photo.png"
      />
      <Contact />
    </PageMain>
  );
}
