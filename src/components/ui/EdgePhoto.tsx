import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import Reveal from "./Reveal";

/** Words beside a photo that comes in from the edge of the screen, rounded on its inner end. */
export default function EdgePhoto({
  photo,
  alt = "",
  focus = "50% 50%",
  side = "left",
  children,
}: {
  photo: StaticImageData;
  alt?: string;
  /** Which part of the photo to keep in view, as an object-position. */
  focus?: string;
  side?: "left" | "right";
  children: ReactNode;
}) {
  const left = side === "left";

  return (
    <section className="relative py-12 lg:py-20">
      <Reveal
        className={`relative h-72 sm:h-96 lg:absolute lg:inset-y-20 lg:h-auto ${
          left ? "mr-[8%] lg:left-0 lg:right-[55.5%] lg:mr-0" : "ml-[8%] lg:left-[55.5%] lg:right-0 lg:ml-0"
        }`}
      >
        <div
          className={`enter absolute inset-0 overflow-hidden ${
            left ? "rounded-e-full [--from:-9rem_0]" : "rounded-s-full [--from:9rem_0]"
          }`}
        >
          <Image
            src={photo}
            alt={alt}
            fill
            placeholder="blur"
            sizes="(min-width: 64rem) 50vw, 95vw"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      </Reveal>
      <div className="shell pt-10 lg:grid lg:min-h-[36rem] lg:content-center lg:py-10">
        <div className={`lg:w-[46%] ${left ? "lg:ml-auto" : ""}`}>{children}</div>
      </div>
    </section>
  );
}
