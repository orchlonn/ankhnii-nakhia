import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import {
  capsuleLime,
  capsuleTeal,
  compass,
  softgel,
  stacks,
  tabletMint,
  tabletWhite,
} from "@/objects";
import { healthDayPhotos, team } from "@/photos";
import Achievements from "./Achievements";
import CeoQuote from "./CeoQuote";
import CTABanner from "./CTABanner";
import Highlights from "./Highlights";
import Partners from "./Partners";
import PillBand from "./PillBand";
import Stats from "./Stats";
import MoreLink from "./ui/MoreLink";
import NotchedPhoto from "./ui/NotchedPhoto";
import Object3d from "./ui/Object3d";
import ObjectCard from "./ui/ObjectCard";
import Reveal from "./ui/Reveal";

const aims = [
  { key: "mission", object: compass, tone: "mint" },
  { key: "vision", object: stacks, tone: "lime" },
] as const;

const values = [
  { key: "quality", object: tabletWhite },
  { key: "reliability", object: capsuleTeal },
  { key: "responsibility", object: tabletMint },
  { key: "accessibility", object: softgel },
] as const;

/** An overview: each part gives the gist and links to its own page. */
export default async function About() {
  const t = await getTranslations("about");
  const nav = await getTranslations("header.nav.aboutDropdown");
  const photos = await getTranslations("photos");

  return (
    <div className="pt-28 lg:pt-44">
      <section className="shell">
        <NotchedPhoto side="right" photo={team} focus="50% 60%" object={capsuleLime}>
          <h2 className="enter text-title text-ink">
            {t("heroTitle")} {t("heroHighlight")}
          </h2>
          <p
            className="enter mt-6 max-w-[36rem] leading-relaxed"
            style={{ "--i": 1 } as CSSProperties}
          >
            {t("heroDescription")}
          </p>
          <div className="enter mt-6" style={{ "--i": 2 } as CSSProperties}>
            <MoreLink href="/about/company">{nav("company")}</MoreLink>
          </div>
        </NotchedPhoto>
      </section>

      <Stats className="pt-24 lg:pt-36" />
      <div className="pt-16 lg:pt-24">
        <Highlights />
      </div>

      <div className="pt-28 lg:pt-44">
        <CeoQuote />
      </div>

      <Reveal className="shell grid gap-x-5 gap-y-30 pb-5 pt-52 lg:grid-cols-2 lg:pt-68">
        {aims.map(({ key, object, tone }, i) => (
          <ObjectCard
            key={key}
            tone={tone}
            place={i}
            object={<Object3d src={object} sizes="24rem" className="h-auto w-full" />}
          >
            <h2 className="text-title text-ink">{t(`${key}.title`)}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t(`${key}.description`)}</p>
          </ObjectCard>
        ))}
      </Reveal>
      <PillBand
        title={t("values.title")}
        items={values.map(({ key, object }) => ({
          object,
          title: t(`values.${key}.title`),
          text: t(`values.${key}.desc`),
        }))}
      />

      <div className="pt-28 lg:pt-44">
        <Achievements />
      </div>
      <div className="pt-28 lg:pt-44">
        <Partners />
      </div>

      <section className="shell pt-28 lg:pb-14 lg:pt-52">
        <NotchedPhoto
          photo={healthDayPhotos[4]}
          alt={photos("healthDay")}
          focus="100% 50%"
          object={softgel}
        >
          <h2 className="enter text-title text-ink">{t("socialResponsibility.title")}</h2>
          <p
            className="enter mt-6 max-w-[36rem] leading-relaxed"
            style={{ "--i": 1 } as CSSProperties}
          >
            {t("socialResponsibility.p1")}
          </p>
          <div className="enter mt-6" style={{ "--i": 2 } as CSSProperties}>
            <MoreLink href="/about/social-responsibility">{nav("socialResponsibility")}</MoreLink>
          </div>
        </NotchedPhoto>
      </section>
      <CTABanner />
    </div>
  );
}
