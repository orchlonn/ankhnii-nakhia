import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { getTranslations } from "next-intl/server";
import CTABanner from "./CTABanner";
import PageBanner from "./PageBanner";
import PageMain from "./PageMain";
import Services from "./Services";
import { services, type ServiceKey } from "./services-data";
import Capsule, { tones } from "./ui/Capsule";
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
  const { photo, focus } = services.find(({ key }) => key === service)!;
  const [first, ...rest] = text;
  // The pharmacy's heading only repeats the title above.
  const repeats = heading === title;
  const GoalHeading = repeats ? "h2" : "h3";

  return (
    <PageMain>
      <PageBanner title={title} photo={photo} focus={focus} morph={`photo-${service}`} />

      <section className="py-16 lg:py-28">
        <Reveal className="shell">
          {!repeats && (
            <h2 className="enter mb-8 max-w-4xl text-title text-ink lg:mb-12">{heading}</h2>
          )}
          <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <p className="enter text-intro text-ink" style={{ "--i": 1 } as CSSProperties}>
              {first}
            </p>
            <div className="enter prose-text space-y-5" style={{ "--i": 2 } as CSSProperties}>
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        {goals.length > 0 && (
          <div className="shell mt-14 grid gap-4 lg:mt-20 lg:gap-6">
            {goals.map((goal, i) => (
              <Reveal key={goal.title}>
                <Capsule
                  className="@2xl:min-h-52"
                  start={{
                    className: `${tones[i % 2 ? "forest" : "brand"]} grid items-center px-8 pb-8 pt-14 text-center @2xl:w-[36%] @2xl:py-8 @2xl:pl-[6%] @2xl:pr-8 @2xl:text-left`,
                    content: (
                      <GoalHeading className="text-heading">
                        {goal.title.replace(/:$/, "")}
                      </GoalHeading>
                    ),
                  }}
                  end={{
                    className: `${tones.sky} grid items-center px-8 pb-16 pt-8 text-center @2xl:flex-1 @2xl:py-8 @2xl:pl-10 @2xl:pr-[9%] @2xl:text-left`,
                    content: <p className="text-lg leading-relaxed">{goal.text}</p>,
                  }}
                />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="mt-14 lg:mt-20">
          <div className="enter">
            <PhotoStrip
              photos={photos}
              label={title}
              height={photoHeight}
              previousLabel={controls("previous")}
              nextLabel={controls("next")}
            />
          </div>
        </Reveal>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <Reveal>
          <h2 className="enter mb-8 text-title text-ink lg:mb-12">{t("title")}</h2>
        </Reveal>
        <Services except={service} />
      </section>

      <CTABanner />
    </PageMain>
  );
}
