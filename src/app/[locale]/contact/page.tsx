import { getTranslations, setRequestLocale } from "next-intl/server";
import Contact from "@/components/Contact";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { counter } from "@/photos";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("contact");
  const photos = await getTranslations("photos");

  return (
    <PageMain>
      <PageBanner
        title={t("title")}
        subtitle={t("subtitle")}
        photo={counter}
        photoAlt={photos("counter")}
        focus="50% 22%"
      />
      <Contact />
    </PageMain>
  );
}
