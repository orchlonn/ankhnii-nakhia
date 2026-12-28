import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import Reveal from "./ui/Reveal";

const keys = ["standard", "sixBranches", "team", "insurance"] as const;

/** What sets the company apart, one fact to a line. */
export default async function Highlights({ className = "" }: { className?: string }) {
  const t = await getTranslations("about.highlights");

  return (
    <Reveal className={className}>
      <dl>
        {keys.map((key, i) => (
          <div
            key={key}
            className="enter grid gap-x-10 gap-y-2 border-t border-line py-7 last:border-b md:grid-cols-[5fr_7fr] lg:py-9"
            style={{ "--i": i } as CSSProperties}
          >
            <dt className="text-heading text-ink">{t(`${key}.title`)}</dt>
            <dd className="max-w-xl text-lg leading-relaxed md:pt-1.5">{t(`${key}.desc`)}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
