import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { bear, box, capsuleLime, capsuleTeal, cross, softgel } from "@/objects";
import Object3d from "./ui/Object3d";
import { tones } from "./ui/ObjectCard";
import Reveal from "./ui/Reveal";

const branches = [
  { key: "ankhnyNakhia", object: cross, tone: "mint" },
  { key: "azynNakhia1", object: capsuleTeal, tone: "lime" },
  { key: "azynNakhia2", object: softgel, tone: "amber" },
  { key: "shineNakhia", object: capsuleLime, tone: "mint" },
  { key: "azKids", object: bear, tone: "amber" },
  { key: "supply", object: box, tone: "lime" },
] as const;

/** The branches, a card each. */
export default async function Products() {
  const t = await getTranslations("products");

  return (
    <Reveal className="shell pt-28 lg:pt-44">
      <ul className="grid gap-x-5 gap-y-10 md:grid-cols-2 lg:gap-y-12">
        {branches.map(({ key, object, tone }, i) => (
          <li key={key} className="enter @container" style={{ "--i": i } as CSSProperties}>
            <div
              className={`flex h-full min-h-44 items-center justify-between gap-3 rounded-card bg-linear-to-b py-7 pl-6 pr-3 lg:min-h-56 lg:pl-10 lg:pr-8 ${tones[tone]}`}
            >
              <div>
                <h2 className="text-heading text-[length:clamp(1.125rem,6.6cqi,1.875rem)] text-ink">
                  {t(`${key}.name`)}
                </h2>
                <p className="mt-2 max-w-64 leading-snug">{t(`${key}.desc`)}</p>
              </div>
              <div
                className="pop -my-10 w-[clamp(5.5rem,34cqi,14rem)] shrink-0 lg:-my-14"
                style={{ "--i": i + 1 } as CSSProperties}
              >
                <Object3d src={object} sizes="14rem" className="h-auto w-full" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
