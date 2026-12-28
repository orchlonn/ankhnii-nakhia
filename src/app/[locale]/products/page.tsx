import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Products from "@/components/Products";
import { pin } from "@/objects";

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("products");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} object={pin} />
      <Products />
      <CTABanner />
    </PageMain>
  );
}
