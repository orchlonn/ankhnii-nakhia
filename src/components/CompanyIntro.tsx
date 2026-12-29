import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { capsuleTeal } from "@/objects";
import { counter } from "@/photos";
import MoreLink from "./ui/MoreLink";
import NotchedPhoto from "./ui/NotchedPhoto";

export default async function CompanyIntro() {
  const t = await getTranslations("about");
  const intro = await getTranslations("companyIntro");
  const nav = await getTranslations("header.nav.aboutDropdown");
  const photos = await getTranslations("photos");

  return (
    <section className="shell pt-20 lg:pt-[clamp(8rem,12vw,11rem)]">
      <NotchedPhoto photo={counter} alt={photos("counter")} object={capsuleTeal}>
        <h2 className="enter text-title text-ink">
          {t("heroTitle")} {t("heroHighlight")}
        </h2>
        <p
          className="enter mt-6 max-w-[36rem] leading-relaxed"
          style={{ "--i": 1 } as CSSProperties}
        >
          {intro("description")}
        </p>
        <div className="enter mt-6" style={{ "--i": 2 } as CSSProperties}>
          <MoreLink href="/about/company">{nav("company")}</MoreLink>
        </div>
      </NotchedPhoto>
    </section>
  );
}
