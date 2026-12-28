import Products from "@/components/Products";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { getTranslations } from "next-intl/server";

export default async function ProductsPage() {
  const t = await getTranslations("products");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} />
      <Products />
    </PageMain>
  );
}
