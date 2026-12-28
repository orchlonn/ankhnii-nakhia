import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import Object3d from "./ui/Object3d";
import Reveal from "./ui/Reveal";

export interface PillItem {
  object: StaticImageData;
  title: string;
  text: string;
}

/** A dark panel with a few things worth saying side by side, a pill above each. */
export default function PillBand({ title, items }: { title?: string; items: PillItem[] }) {
  // Under a title of its own the parts step down a level.
  const Heading = title ? "h3" : "h2";

  return (
    <div className="px-(--frame)">
      <section className="night on-dark panel-shell rounded-panel py-16 text-haze lg:py-[clamp(4rem,7vw,7rem)]">
        {title && (
          <Reveal>
            <h2 className="enter mb-10 text-title text-white lg:mb-14">{title}</h2>
          </Reveal>
        )}
        <Reveal
          className={`grid gap-x-[clamp(2rem,4vw,4rem)] gap-y-12 md:grid-cols-2 ${
            items.length > 3 ? "xl:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {items.map(({ object, title, text }, i) => (
            <div key={title} className="enter" style={{ "--i": i } as CSSProperties}>
              <div className="pop -ml-4 w-32 lg:w-36" style={{ "--i": i + 1 } as CSSProperties}>
                <Object3d src={object} sizes="9rem" className="h-auto w-full" />
              </div>
              <Heading className="mt-4 text-heading text-white">{title}</Heading>
              <p className="mt-3 max-w-md">{text}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
