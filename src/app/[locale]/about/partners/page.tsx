import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import CTABanner from "@/components/CTABanner";
import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import { PartnerLogo } from "@/components/Partners";
import Reveal from "@/components/ui/Reveal";
import { partners } from "@/photos";

export default async function PartnersPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations("partners");

  return (
    <PageMain>
      <PageBanner title={t("title")} subtitle={t("subtitle")} />
      <section className="bg-sky pb-16 lg:pb-28">
        <Reveal className="shell">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {partners.map((partner, i) => (
              <li
                key={partner.name}
                className="enter"
                style={{ "--i": i % 5, "--from": "0 4rem" } as CSSProperties}
              >
                <PartnerLogo {...partner} />
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <CTABanner />
    </PageMain>
  );
}
