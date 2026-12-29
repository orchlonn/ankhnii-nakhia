import type { CSSProperties, ReactNode } from "react";

export const tones = {
  mint: "from-mint-top to-mint-end",
  lime: "from-lime-top to-lime-end",
  amber: "from-amber-top to-amber-end",
};

export type Tone = keyof typeof tones;

/**
 * A coloured card with a 3D object standing out of its top edge, 6.5rem above
 * it, so leave that much room. The object jumps into place once the Reveal
 * around it is on screen, and lifts when the card holds a link and is pointed at.
 */
export default function ObjectCard({
  tone,
  object,
  place = 0,
  children,
}: {
  tone: Tone;
  /** An <Object3d> that fills the width it is given. */
  object: ReactNode;
  /** Its turn when several arrive together. */
  place?: number;
  children: ReactNode;
}) {
  return (
    <div className="enter h-full" style={{ "--i": place } as CSSProperties}>
      <div
        className={`card relative flex h-full flex-col rounded-card bg-linear-to-b px-7 pb-7 pt-58 lg:px-9 lg:pb-9 lg:pt-68 ${tones[tone]}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-26 mx-auto w-[min(23.5rem,96%)] max-lg:w-80"
        >
          <div className="pop">
            <div className="card-object">{object}</div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
