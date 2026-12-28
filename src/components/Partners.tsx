import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { partners } from "@/photos";
import Marquee from "./ui/Marquee";
import Reveal from "./ui/Reveal";

export function PartnerLogo({ name, logo }: (typeof partners)[number]) {
  return (
    <div className="grid h-28 place-items-center rounded-full bg-white px-8 sm:px-12 lg:h-30">
      <Image src={logo} alt={name} sizes="200px" loading="eager" className="h-16 w-full object-contain" />
    </div>
  );
}

/** Partner logos in two rows that slide past each other. */
export default async function Partners() {
  const t = await getTranslations("partners");
  const controls = await getTranslations("controls");

  const half = partners.length / 2;
  // The rows start at opposite ends of the list, so a logo is never above itself.
  const rows = [partners, [...partners.slice(half), ...partners.slice(0, half)]];

  return (
    <section className="bg-sky py-20 lg:py-28">
      <Reveal className="shell">
        <h2 className="enter text-title text-ink">{t("title")}</h2>
      </Reveal>
      <div className="mt-10 lg:mt-14">
        <Marquee
          pauseLabel={controls("pause")}
          playLabel={controls("play")}
          rows={rows.map((row) =>
            row.map((partner) => (
              <div key={partner.name} className="w-60 shrink-0 px-2 lg:w-70">
                <PartnerLogo {...partner} />
              </div>
            ))
          )}
        />
      </div>
    </section>
  );
}
