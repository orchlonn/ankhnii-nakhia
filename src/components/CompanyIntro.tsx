import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import StatPills from "./StatPills";
import Reveal from "./ui/Reveal";

export default async function CompanyIntro() {
  const t = await getTranslations("companyIntro");
  const nav = await getTranslations("header.nav.aboutDropdown");

  return (
    <section className="shell grid items-center gap-14 py-20 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-32">
      <Reveal>
        <h2 className="enter text-title text-ink">{t("title")}</h2>
        <p className="enter prose-text mt-6" style={{ "--i": 1 } as CSSProperties}>
          {t("description")}
        </p>
        <div className="enter mt-8" style={{ "--i": 2 } as CSSProperties}>
          <Link href="/about/company" className="btn btn-brand">
            {nav("company")}
            <ArrowRight aria-hidden className="arrow size-5" />
          </Link>
        </div>
      </Reveal>
      <StatPills />
    </section>
  );
}
