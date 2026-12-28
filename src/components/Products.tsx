import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { tones } from "./ui/Capsule";
import Reveal from "./ui/Reveal";

const branches = [
  { key: "ankhnyNakhia", tone: "brand" },
  { key: "azynNakhia1", tone: "sprout" },
  { key: "azynNakhia2", tone: "skyDeep" },
  { key: "shineNakhia", tone: "forest" },
  { key: "azKids", tone: "sky" },
  { key: "supply", tone: "brand" },
] as const;

/** The branches, a capsule each. */
export default async function Products() {
  const t = await getTranslations("products");

  return (
    <Reveal className="shell py-16 lg:py-28">
      <ul className="grid gap-4 lg:grid-cols-2 lg:gap-6">
        {branches.map(({ key, tone }, i) => (
          <li
            key={key}
            className={`enter grid min-h-44 content-center rounded-full px-14 py-8 lg:min-h-56 lg:px-20 ${tones[tone]}`}
            style={{ "--i": i, "--from": i % 2 ? "6rem 0" : "-6rem 0" } as CSSProperties}
          >
            <h2 className="text-heading">{t(`${key}.name`)}</h2>
            <p className="mt-2 max-w-sm text-lg leading-snug">{t(`${key}.desc`)}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
