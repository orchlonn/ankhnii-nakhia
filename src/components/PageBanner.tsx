/// <reference types="react/canary" />
import { ViewTransition, type CSSProperties, type ReactNode } from "react";
import type { StaticImageData } from "next/image";
import {
  beadAmber,
  beadLime,
  beadWhite,
  capsuleTeal,
  tabletWhite,
} from "@/objects";
import Screen from "./Screen";
import Stage from "./Stage";
import Awake from "./ui/Awake";
import Floaters, { type Floater } from "./ui/Floaters";
import Object3d from "./ui/Object3d";
import Reveal from "./ui/Reveal";

const floaters: Floater[] = [
  {
    src: tabletWhite,
    className:
      "left-[7%] bottom-36 w-14 lg:left-auto lg:right-[41%] lg:bottom-auto lg:top-[24%] lg:w-24",
    sizes: "6rem",
    from: "9rem, 5rem",
    depth: "5rem",
    delay: 350,
    period: 6.5,
  },
  {
    src: capsuleTeal,
    className: "hidden right-[3%] bottom-[12%] w-32 lg:block",
    sizes: "8rem",
    from: "-10rem, -6rem",
    depth: "7rem",
    delay: 420,
    period: 7.5,
  },
  {
    src: beadLime,
    className:
      "right-[6%] bottom-56 w-6 lg:bottom-auto lg:right-[8%] lg:top-[34%] lg:w-8",
    sizes: "3rem",
    from: "-8rem, 5rem",
    depth: "3rem",
    delay: 400,
    period: 5,
  },
  {
    src: beadWhite,
    className: "hidden right-[42%] top-[72%] w-6 lg:block",
    sizes: "3rem",
    from: "8rem, -5rem",
    depth: "2rem",
    delay: 460,
    period: 4.4,
  },
  {
    src: beadAmber,
    className:
      "left-[24%] bottom-14 w-5 lg:left-auto lg:bottom-auto lg:right-[37%] lg:top-[58%]",
    sizes: "3rem",
    from: "6rem, -2rem",
    depth: "4rem",
    delay: 500,
    period: 5.6,
  },
];

/** An object that travels here from a card uses the same, so it is loaded when it lands. */
export const bannerSizes = "(min-width: 64rem) 36vw, 20rem";

/** The top of every inner page: its title, and an object that stands for it. */
export default function PageBanner({
  title,
  subtitle,
  object,
  travels,
  children,
}: {
  title: string;
  subtitle?: string;
  object?: StaticImageData;
  /** The name this object has on a card elsewhere. From there it travels here. */
  travels?: string;
  /** Something else to show where the object would be. */
  children?: ReactNode;
}) {
  const picture = object && (
    <div className="hover">
      <Object3d
        src={object}
        sizes={bannerSizes}
        eager
        first
        className="h-auto w-full"
      />
    </div>
  );

  return (
    <Awake>
      <Reveal wait={2000} className="relative px-(--frame) pt-(--frame)">
        <Screen className="banner flex flex-col justify-end max-lg:pb-68 lg:min-h-[clamp(28rem,66svh,38rem)]">
          <div className="panel-shell relative z-1 pt-28 lg:w-[64%] lg:pb-20 lg:pt-36">
            <h1 className="text-banner text-white wrap-break-word">
              <span className="line-mask block">
                <span className="block">{title}</span>
              </span>
            </h1>
            {subtitle && (
              <p className="arrive mt-5 max-w-lg text-[1.0625rem] leading-relaxed [--delay:200ms] lg:text-[1.1875rem]">
                {subtitle}
              </p>
            )}
          </div>
          <Floaters items={floaters} />
        </Screen>
        <div
          className={`pointer-events-none absolute z-2 ${
            object
              ? "-bottom-18 right-[6%] w-76 sm:w-88 lg:-bottom-34 lg:right-[calc(var(--edge)+2.5vw)] lg:w-[clamp(25rem,36vw,37rem)]"
              : "-bottom-10 right-[8%] w-52 lg:-bottom-14 lg:right-[calc(var(--edge)+3vw)] lg:w-[clamp(18rem,25vw,25rem)]"
          }`}
        >
          <Stage>
            <div
              className="parallax"
              style={{ "--depth": "-2.5rem" } as CSSProperties}
            >
              {travels ? (
                <ViewTransition name={travels} share="object" default="none">
                  {picture}
                </ViewTransition>
              ) : (
                <div className="land">{picture ?? children}</div>
              )}
            </div>
          </Stage>
        </div>
      </Reveal>
    </Awake>
  );
}
