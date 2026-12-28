import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import Reveal from "./ui/Reveal";

const pills = [
  { key: "founded", tone: "bg-brand text-white" },
  { key: "branches", tone: "bg-sprout text-ink" },
  { key: "experience", tone: "bg-sky-deep text-ink" },
  { key: "staff", tone: "bg-forest text-white" },
  { key: "medicines", tone: "bg-sky text-ink" },
] as const;

/** The company in numbers, as a tray of tablets that roll into place. */
export default async function StatPills({ inRow = false }: { inRow?: boolean }) {
  const t = await getTranslations("stats");

  return (
    <Reveal className="@container">
      <dl
        className={`grid grid-cols-2 gap-3 @xl:grid-cols-3 @xl:gap-5 ${
          inRow ? "@5xl:grid-cols-6" : ""
        }`}
      >
        {pills.map(({ key, tone }, i) => (
          <div
            key={key}
            className={`enter @container flex flex-col items-center justify-center rounded-full text-center ${tone} ${
              i === 0 ? "col-span-2 aspect-[2.05] [--from:60%_0] @xl:aspect-auto" : "roll aspect-square"
            }`}
            style={{ "--i": i } as CSSProperties}
          >
            <dt
              className={`order-2 text-balance leading-tight ${
                i === 0 ? "text-[max(1rem,3.7cqi)]" : "max-w-[75%] text-[max(0.9375rem,7.4cqi)]"
              }`}
            >
              {t(`${key}.label`)}
            </dt>
            <dd
              className={`font-semibold leading-none tracking-[-0.045em] ${
                i === 0 ? "text-[25cqi]" : "text-[37cqi]"
              }`}
            >
              {t(`${key}.value`)}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
