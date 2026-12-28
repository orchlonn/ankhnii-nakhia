import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import { Leaves } from "./Logo";

export interface CrossPhoto {
  photo: StaticImageData;
  alt: string;
  /** Which part of the photo to keep in view, as an object-position. */
  focus: string;
}

// Where each arm sits, how it rounds, where it hides behind the centre before
// it slides out, and how far it drifts as the page scrolls.
const arms = {
  top: {
    className: "col-start-2 row-start-1 rounded-t-full",
    tuck: "0, calc(100% + 0.5rem)",
    drift: "0 -9%",
    share: 0.48,
  },
  right: {
    className: "col-start-3 row-start-2 rounded-e-full",
    tuck: "calc(-100% - 0.5rem), 0",
    drift: "9% 0",
    share: 0.62,
  },
  bottom: {
    className: "col-start-2 row-start-3 rounded-b-full",
    tuck: "0, calc(-100% - 0.5rem)",
    drift: "0 9%",
    share: 0.48,
  },
  left: {
    className: "col-start-1 row-start-2 rounded-s-full",
    tuck: "calc(100% + 0.5rem), 0",
    drift: "-9% 0",
    share: 0.62,
  },
};

export type CrossSide = keyof typeof arms;

/**
 * The company's logo at the size of a poster: four rounded arms around a
 * centre, with a photo in each arm. Give it a width; it stays square.
 */
export default function Cross({
  photos,
  className = "",
}: {
  photos: Record<CrossSide, CrossPhoto>;
  className?: string;
}) {
  return (
    <div
      className={`grid aspect-square grid-cols-[3fr_4fr_3fr] grid-rows-[3fr_4fr_3fr] gap-2 ${className}`}
    >
      {(Object.keys(arms) as CrossSide[]).map((side, i) => {
        const { photo, alt, focus } = photos[side];
        const arm = arms[side];
        return (
          <div
            key={side}
            className={`cross-arm relative overflow-hidden ${arm.className}`}
            style={{ "--i": i, "--tuck": arm.tuck, "--drift": arm.drift } as CSSProperties}
          >
            <Image
              src={photo}
              alt={alt}
              fill
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              sizes={`(min-width: 56rem) ${Math.round(arm.share * 54)}vw, ${Math.round(arm.share * 95)}vw`}
              className="object-cover"
              style={{ objectPosition: focus }}
            />
          </div>
        );
      })}
      <div className="cross-centre relative z-1 col-start-2 row-start-2 grid place-items-center bg-brand">
        <Leaves className="w-[62%] text-sprout" />
      </div>
    </div>
  );
}
