import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import Reveal from "./ui/Reveal";

const keys = ["founded", "experience", "branches", "staff", "medicines"] as const;

/** The company in numbers, on one line where there is room. */
export default async function Stats({ className = "" }: { className?: string }) {
  const t = await getTranslations("stats");

  return (
    <Reveal className={`shell ${className}`}>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-3 lg:flex lg:justify-between">
        {keys.map((key, i) => (
          <div
            key={key}
            className="enter flex flex-col-reverse justify-end max-sm:first:col-span-2"
            style={{ "--i": i } as CSSProperties}
          >
            <dt className="mt-1.5">{t(`${key}.label`)}</dt>
            <dd className="text-[clamp(3rem,5vw,4.75rem)] font-semibold leading-none tracking-[-0.055em] text-deep tabular-nums">
              {t(`${key}.value`)}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}
