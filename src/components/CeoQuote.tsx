import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ceo } from "@/photos";
import EdgePhoto from "./ui/EdgePhoto";
import Reveal from "./ui/Reveal";

export default async function CeoQuote() {
  const t = await getTranslations("about.ceoMessage");
  const nav = await getTranslations("header.nav.aboutDropdown");

  return (
    <EdgePhoto photo={ceo} alt={t("name")} focus="50% 78%">
      <Reveal>
        <blockquote className="enter text-lead text-ink">{t("p1")}</blockquote>
        <div className="enter mt-8" style={{ "--i": 1 } as CSSProperties}>
          <p className="text-lg font-semibold text-ink">{t("name")}</p>
          <p className="mt-1">{t("position")}</p>
          <Link href="/about/ceo-message" className="btn btn-sky mt-8">
            {nav("ceoMessage")}
            <ArrowRight aria-hidden className="arrow size-5" />
          </Link>
        </div>
      </Reveal>
    </EdgePhoto>
  );
}
