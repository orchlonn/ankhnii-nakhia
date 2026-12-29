import type { CSSProperties } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { partners } from "@/photos";
import Marquee from "./ui/Marquee";
import Reveal from "./ui/Reveal";

export function PartnerLogo({ name, logo }: (typeof partners)[number]) {
  return (
    <div className="grid h-30 place-items-center rounded-[1.75rem] bg-white px-7 ring-[1.5px] ring-line ring-inset">
      <Image
        src={logo}
        alt={name}
        sizes="200px"
        loading="eager"
        className="h-16 w-full object-contain"
      />
    </div>
  );
}

/** Partner logos on a belt that never ends. */
export default async function Partners() {
  const t = await getTranslations("partners");
  const controls = await getTranslations("controls");

  return (
    <section>
      <Reveal className="shell text-center">
        <h2 className="enter text-title text-ink">{t("title")}</h2>
        <p className="enter mt-3 text-lg" style={{ "--i": 1 } as CSSProperties}>
          {t("subtitle")}
        </p>
      </Reveal>
      <Reveal className="mt-10 lg:mt-12">
        <div className="enter">
          <Marquee pauseLabel={controls("pause")} playLabel={controls("play")}>
            {partners.map((partner) => (
              <div key={partner.name} className="w-58 shrink-0 px-2">
                <PartnerLogo {...partner} />
              </div>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
