import type { CSSProperties, ReactNode } from "react";

export const tones = {
  brand: "bg-brand text-white on-dark",
  forest: "bg-forest text-white on-dark",
  sprout: "bg-sprout text-ink",
  sky: "bg-sky text-ink",
  skyDeep: "bg-sky-deep text-ink",
};

export type Tone = keyof typeof tones;

/**
 * A medicine capsule in two halves that slide together when they scroll into
 * view, inside a Reveal. Upright in a narrow space, lying down in a wide one.
 */
export default function Capsule({
  start,
  end,
  className = "",
  delay = 0,
  children,
}: {
  start: { content: ReactNode; className?: string };
  end: { content: ReactNode; className?: string };
  className?: string;
  /** Place in the queue when several capsules arrive together. */
  delay?: number;
  /** Laid over both halves, such as a link that covers the whole capsule. */
  children?: ReactNode;
}) {
  const queue = { "--i": delay } as CSSProperties;

  return (
    <div className="@container">
      <div
        className={`capsule flex flex-col [--part-y:-0.3rem] @2xl:flex-row @2xl:[--part-x:-0.4rem] @2xl:[--part-y:0] ${className}`}
      >
        <div
          className={`capsule-half capsule-start enter relative min-h-44 overflow-hidden rounded-t-[11rem] [--from:0_-3rem] @2xl:min-h-0 @2xl:rounded-none @2xl:rounded-s-full @2xl:[--from:-7rem_0] ${start.className ?? ""}`}
          style={queue}
        >
          {start.content}
        </div>
        <div
          className={`capsule-half capsule-end enter relative min-h-44 overflow-hidden rounded-b-[11rem] [--from:0_3rem] @2xl:min-h-0 @2xl:rounded-none @2xl:rounded-e-full @2xl:[--from:7rem_0] ${end.className ?? ""}`}
          style={queue}
        >
          {end.content}
        </div>
        {children}
      </div>
    </div>
  );
}
