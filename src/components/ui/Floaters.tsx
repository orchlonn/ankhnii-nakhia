import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import Object3d from "./Object3d";

export interface Floater {
  src: StaticImageData;
  /** Where it hangs and how wide it is. */
  className: string;
  sizes: string;
  /** Where it flies in from, as an offset from where it ends up. */
  from: string;
  /** How far it is left behind while the first screen scrolls away. */
  depth: string;
  /** Milliseconds before it sets off. */
  delay: number;
  /** Seconds for one sway. No two alike, so they never move in step. */
  period: number;
}

/** Tablets and beads that hang around a page's main object. Goes inside a Reveal. */
export default function Floaters({ items }: { items: readonly Floater[] }) {
  return items.map(({ src, className, sizes, from, depth, delay, period }, i) => (
    <div
      key={i}
      aria-hidden
      className="parallax pointer-events-none absolute inset-0"
      style={{ "--depth": depth } as CSSProperties}
    >
      <div
        className={`floater absolute ${className}`}
        style={{ "--from": from, "--delay": `${delay}ms` } as CSSProperties}
      >
        <Object3d
          src={src}
          sizes={sizes}
          eager
          className="drift h-auto w-full"
          style={
            { "--period": `${period}s`, animationDelay: `${-period * i * 0.37}s` } as CSSProperties
          }
        />
      </div>
    </div>
  ));
}
