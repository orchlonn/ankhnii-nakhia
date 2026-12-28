import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import Object3d from "./Object3d";
import Photo from "./Photo";
import Reveal from "./Reveal";

/**
 * A large photo with a white panel cut into one of its lower corners, and an
 * object hanging off the opposite one. On small screens the words come first.
 */
export default function NotchedPhoto({
  photo,
  alt = "",
  focus = "50% 50%",
  side = "left",
  object,
  children,
}: {
  photo: StaticImageData;
  alt?: string;
  /** Which part of the photo to keep in view, as an object-position. */
  focus?: string;
  /** Where the words are. */
  side?: "left" | "right";
  object?: StaticImageData;
  /** Give each part the class "enter". */
  children: ReactNode;
}) {
  const left = side === "left";

  return (
    <div className="relative flex flex-col-reverse gap-9 lg:grid lg:grid-cols-12 lg:items-end lg:gap-0">
      <Reveal
        className={`lg:row-start-1 ${left ? "lg:col-start-5 lg:col-end-13" : "lg:col-start-1 lg:col-end-9"}`}
      >
        <div className="enter relative aspect-4/3 overflow-clip rounded-panel lg:aspect-5/4">
          <Photo
            src={photo}
            alt={alt}
            fill
            sizes="(min-width: 64rem) 62vw, 100vw"
            className="pan object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      </Reveal>
      <Reveal
        className={`relative z-1 lg:-mb-14 lg:row-start-1 lg:bg-white lg:py-14 ${
          left
            ? "notch-left lg:col-start-1 lg:col-end-8 lg:rounded-tr-panel lg:pr-14"
            : "notch-right lg:col-start-6 lg:col-end-13 lg:rounded-tl-panel lg:pl-14"
        }`}
      >
        {children}
      </Reveal>
      {object && (
        <div
          aria-hidden
          className={`pointer-events-none absolute z-2 w-34 max-lg:-bottom-12 lg:-top-24 lg:w-[clamp(9rem,17vw,16.5rem)] ${
            left ? "right-1 lg:-right-14" : "right-1 lg:-left-14 lg:right-auto"
          }`}
        >
          <Object3d src={object} sizes="17rem" className="turn h-auto w-full" />
        </div>
      )}
    </div>
  );
}
