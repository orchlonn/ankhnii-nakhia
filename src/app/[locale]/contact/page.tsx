import { getTranslations, setRequestLocale } from "next-intl/server";
import Contact from "@/components/Contact";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { chat } from "@/objects";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("contact");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} object={chat} />
      <Contact />
    </PageMain>
  );
}
