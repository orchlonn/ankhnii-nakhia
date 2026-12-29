import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { getTranslations } from "next-intl/server";
import { capsuleLime, tabletWhite } from "@/objects";
import CTABanner from "./CTABanner";
import PageBanner from "./PageBanner";
import PageMain from "./PageMain";
import Services from "./Services";
import { services, type ServiceKey } from "./services-data";
import Object3d from "./ui/Object3d";
import PhotoStrip from "./ui/PhotoStrip";
import Reveal from "./ui/Reveal";

/** Shared layout of the three service pages. */
export default async function ServiceDetail({
  service,
  heading,
  text,
  goals = [],
  photos,
  photoHeight,
}: {
  service: ServiceKey;
  heading: string;
  /** Paragraphs. The first one is set larger. */
  text: string[];
  goals?: { title: string; text: string }[];
  photos: StaticImageData[];
  photoHeight?: string;
}) {
  const t = await getTranslations("services");
  const controls = await getTranslations("controls");
  const title = t(`${service}.title`);
  const { object } = services.find(({ key }) => key === service)!;
  const [first, ...rest] = text;
  // The pharmacy's heading only repeats the title above.
  const repeats = heading === title;
  const GoalHeading = repeats ? "h2" : "h3";

  return (
    <PageMain>
      <PageBanner title={title} object={object} travels={`object-${service}`} />

      <section className="pt-28 lg:pt-40">
        <Reveal first className="shell">
          {!repeats && (
            <h2 className="enter mb-8 max-w-5xl text-title text-ink lg:mb-12">{heading}</h2>
          )}
          <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-[clamp(3rem,6vw,6rem)]">
            <p className="enter text-lead text-ink" style={{ "--i": 1 } as CSSProperties}>
              {first}
            </p>
            <div
              className="enter space-y-5 text-lg leading-relaxed"
              style={{ "--i": 2 } as CSSProperties}
            >
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16 lg:mt-24">
          <div className="enter">
            <PhotoStrip
              photos={photos}
              label={title}
              height={photoHeight}
              previousLabel={controls("previous")}
              nextLabel={controls("next")}
              pauseLabel={controls("pause")}
              playLabel={controls("play")}
            />
          </div>
        </Reveal>

        {goals.length > 0 && (
          <div className="shell mt-20 grid gap-5 lg:mt-28">
            {goals.map((goal, i) => (
              <Reveal key={goal.title}>
                <div
                  className={`enter relative grid gap-4 rounded-card bg-linear-to-b px-7 py-9 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-10 lg:px-12 lg:py-14 ${
                    i % 2 ? "from-lime-top to-lime-end" : "from-mint-top to-mint-end"
                  }`}
                >
                  <div className="flex items-center gap-5 lg:gap-7">
                    <div className="pop w-20 shrink-0 lg:-ml-2 lg:w-28">
                      <Object3d
                        src={i % 2 ? capsuleLime : tabletWhite}
                        sizes="8rem"
                        className="h-auto w-full"
                      />
                    </div>
                    <GoalHeading className="text-heading text-ink">
                      {goal.title.replace(/:$/, "")}
                    </GoalHeading>
                  </div>
                  <p className="text-lg leading-relaxed">{goal.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="shell pt-28 lg:pt-40">
        <Reveal>
          <h2 className="enter text-title text-ink">{t("title")}</h2>
        </Reveal>
        <Services except={service} />
      </section>

      <CTABanner />
    </PageMain>
  );
}
