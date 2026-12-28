import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { getTranslations } from "next-intl/server";

export default async function NewsPage() {
  const t = await getTranslations("news");

  return (
    <PageMain>
      <PageBanner title={t("badge")} subtitle={t("heroDescription")} />
      <section className="bg-white py-20 text-center sm:py-28">
        <h2 className="font-serif text-3xl font-bold text-ink">{t("comingSoon")}</h2>
        <p className="mt-3 text-lg">{t("comingSoonDesc")}</p>
      </section>
    </PageMain>
  );
}
