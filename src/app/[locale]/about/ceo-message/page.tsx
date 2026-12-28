import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import Reveal from "@/components/ui/Reveal";
import { ceo } from "@/photos";

export default async function CeoMessagePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("about.ceoMessage");

  return (
    <PageMain>
      <PageBanner title={t("title")} photo={ceo} photoAlt={t("name")} focus="50% 57%" tall />
      <section className="shell grid gap-10 py-16 lg:grid-cols-[4fr_8fr] lg:gap-20 lg:py-28">
        <Reveal className="order-2 lg:sticky lg:top-32 lg:order-none lg:self-start">
          <p className="enter text-heading text-ink">{t("name")}</p>
          <p className="enter mt-2 max-w-xs text-lg" style={{ "--i": 1 } as CSSProperties}>
            {t("position")}
          </p>
        </Reveal>
        <div>
          <Reveal>
            <p className="enter text-lead text-ink">{t("p1")}</p>
          </Reveal>
          <Reveal className="mt-10 max-w-3xl space-y-6 text-lg leading-[1.75]">
            {(["p2", "p3", "p4", "p5"] as const).map((key, i) => (
              <p key={key} className="enter" style={{ "--i": i } as CSSProperties}>
                {t(key)}
              </p>
            ))}
          </Reveal>
        </div>
      </section>
      <CTABanner />
    </PageMain>
  );
}
