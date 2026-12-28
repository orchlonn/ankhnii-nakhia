import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { capsuleLime, capsuleTeal, softgel, tabletMint } from "@/objects";
import Object3d from "./ui/Object3d";
import Reveal from "./ui/Reveal";

const facts = [
  { key: "standard", object: tabletMint },
  { key: "sixBranches", object: capsuleTeal },
  { key: "team", object: capsuleLime },
  { key: "insurance", object: softgel },
] as const;

/** What sets the company apart, a pill to each fact. */
export default async function Highlights() {
  const t = await getTranslations("about.highlights");

  return (
    <Reveal className="shell">
      <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2 lg:gap-y-14">
        {facts.map(({ key, object }, i) => (
          <li
            key={key}
            className="enter grid grid-cols-[5rem_1fr] items-center gap-4 lg:grid-cols-[7.5rem_1fr] lg:gap-6"
            style={{ "--i": i } as CSSProperties}
          >
            <div className="pop" style={{ "--i": i + 1 } as CSSProperties}>
              <Object3d src={object} sizes="8rem" className="h-auto w-full" />
            </div>
            <div>
              <h3 className="text-heading text-ink">{t(`${key}.title`)}</h3>
              <p className="mt-2 max-w-md">{t(`${key}.desc`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
