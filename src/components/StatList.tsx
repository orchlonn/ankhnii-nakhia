import type { CSSProperties } from "react";
import Reveal from "./Reveal";

export interface Stat {
  value: string;
  label: string;
  /** Years are shown as they are; only amounts count up. */
  isYear?: boolean;
}

function StatValue({ value, isYear }: Stat) {
  const amount = parseInt(value, 10);
  if (isYear || Number.isNaN(amount)) return <>{value}</>;

  return (
    <>
      <span className="sr-only">{value}</span>
      <span
        aria-hidden
        className="count"
        data-suffix={value.replace(/^\d+/, "")}
        style={{ "--to": amount } as CSSProperties}
      />
    </>
  );
}

export default function StatList({ stats }: { stats: Stat[] }) {
  return (
    <Reveal
      variant="group"
      className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="border-l-2 border-leaf pl-4">
          <p className="font-serif text-4xl font-semibold text-ink lining-nums sm:text-5xl">
            <StatValue {...stat} />
          </p>
          <p className="mt-2 text-sm sm:text-base">{stat.label}</p>
        </div>
      ))}
    </Reveal>
  );
}
