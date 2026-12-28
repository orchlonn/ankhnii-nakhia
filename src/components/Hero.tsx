import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  beadAmber,
  beadLime,
  beadWhite,
  capsuleLime,
  softgel,
  tabletMint,
  tabletWhite,
} from "@/objects";
import Capsule from "./Capsule";
import Screen from "./Screen";
import Awake from "./ui/Awake";
import Floaters, { type Floater } from "./ui/Floaters";
import Reveal from "./ui/Reveal";

// Each starts behind the capsule and flies out as it opens.
const floaters: Floater[] = [
  {
    src: tabletWhite,
    className: "left-[66%] top-[7.2rem] w-[clamp(5rem,9vw,9rem)] lg:left-[45.5%] lg:top-[15vh]",
    sizes: "9rem",
    from: "22vw, 28vh",
    depth: "9rem",
    delay: 800,
    period: 6.5,
  },
  {
    src: capsuleLime,
    className: "hidden left-[88.5%] top-[13vh] w-[12vw] max-w-48 lg:block",
    sizes: "12rem",
    from: "-18vw, 26vh",
    depth: "4rem",
    delay: 860,
    period: 7.5,
  },
  {
    src: softgel,
    className: "hidden left-[90%] top-[63vh] w-[8.5vw] max-w-34 lg:block",
    sizes: "9rem",
    from: "-18vw, -12vh",
    depth: "12rem",
    delay: 920,
    period: 6,
  },
  {
    src: tabletMint,
    className: "hidden left-[53.5%] top-[74vh] w-[7vw] max-w-28 lg:block",
    sizes: "8rem",
    from: "12vw, -24vh",
    depth: "6rem",
    delay: 950,
    period: 8,
  },
  {
    src: beadWhite,
    className: "hidden left-[83%] top-[42vh] w-9 lg:block",
    sizes: "3rem",
    from: "-14vw, 8vh",
    depth: "2rem",
    delay: 800,
    period: 5,
  },
  {
    src: beadLime,
    className: "hidden left-[54.5%] top-[38vh] w-7 lg:block",
    sizes: "3rem",
    from: "12vw, 4vh",
    depth: "3rem",
    delay: 840,
    period: 4.4,
  },
  {
    src: beadAmber,
    className: "hidden left-[80%] top-[81vh] w-6 lg:block",
    sizes: "3rem",
    from: "-8vw, -26vh",
    depth: "5rem",
    delay: 900,
    period: 5.6,
  },
];

/** "Чанар. Итгэл. Эрүүл ирээдүй." gets a line for each sentence. */
const toLines = (headline: string) => headline.split(/(?<=\.)\s+/);

export default async function Hero() {
  const t = await getTranslations("hero");
  const nav = await getTranslations("header.nav");
  const footer = await getTranslations("footer");

  const lines = toLines(t("titleHighlight"));
  const longest = Math.max(...lines.map((line) => line.length));

  return (
    <Awake>
      {/* The parts of the capsule only make sense together, so they wait for each other. */}
      <Reveal wait={3000} className="relative px-(--frame) pt-(--frame)">
        <Screen className="max-lg:pb-[min(112vw,40rem)] lg:h-[min(56rem,calc(100svh-1.5rem))] lg:min-h-[42rem]">
          <div className="panel-shell relative z-1 flex flex-col pt-27 lg:h-full lg:max-w-[56rem] lg:justify-center lg:pb-18">
            {/* The type is as large as its longest line allows. */}
            <h1
              className="grid text-hero text-white lg:text-[clamp(3rem,min(7.7vw,108vw/var(--longest)),8.25rem)]"
              style={{ "--longest": longest } as CSSProperties}
            >
              {lines.map((line, i) => (
                <span key={line} className="line-mask block">
                  <span
                    className="block lg:whitespace-nowrap"
                    style={{ "--i": i } as CSSProperties}
                  >
                    {line}{" "}
                  </span>
                </span>
              ))}
            </h1>
            <p className="arrive mt-5 max-w-[31rem] text-[1.0625rem] leading-relaxed [--delay:420ms] lg:mt-7 lg:text-[1.1875rem]">
              {footer("companyDesc")}
            </p>
            <div className="arrive mt-6 flex flex-wrap gap-3 [--delay:520ms] lg:mt-9">
              <Link href="/contact" className="btn btn-white">
                {t("contactButton")}
              </Link>
              <Link href="/services" className="btn btn-line">
                {nav("services")}
              </Link>
            </div>
          </div>
          <Floaters items={floaters} />
        </Screen>
        <Capsule className="max-lg:-bottom-14 max-lg:left-[52%] max-lg:h-[min(128vw,46rem)] lg:left-[71.5%] lg:top-12 lg:h-[min(60rem,calc(100svh+2.2rem))] lg:min-h-[44rem]" />
      </Reveal>
    </Awake>
  );
}
