import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { capsuleTeal } from "@/objects";
import { ceo } from "@/photos";
import MoreLink from "./ui/MoreLink";
import Object3d from "./ui/Object3d";
import Photo from "./ui/Photo";
import Reveal from "./ui/Reveal";

export default async function CeoQuote() {
  const t = await getTranslations("about.ceoMessage");
  const nav = await getTranslations("header.nav.aboutDropdown");

  return (
    <section className="shell grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-[clamp(4rem,8vw,8rem)]">
      <Reveal className="relative">
        <div className="enter relative aspect-4/5 overflow-clip rounded-panel">
          <Photo
            src={ceo}
            alt={t("name")}
            fill
            sizes="(min-width: 64rem) 38vw, 100vw"
            className="pan object-cover object-[50%_60%]"
          />
        </div>
        <div
          aria-hidden
          className="absolute -bottom-8 -right-1 w-32 lg:-bottom-12 lg:-right-20 lg:w-52"
        >
          <Object3d src={capsuleTeal} sizes="13rem" className="turn h-auto w-full" />
        </div>
      </Reveal>
      <Reveal>
        <blockquote className="enter text-lead text-ink">{t("p1")}</blockquote>
        <div className="enter mt-8" style={{ "--i": 1 } as CSSProperties}>
          <p className="text-lg font-semibold text-ink">{t("name")}</p>
          <p className="mt-0.5">{t("position")}</p>
          <div className="mt-6">
            <MoreLink href="/about/ceo-message">{nav("ceoMessage")}</MoreLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
