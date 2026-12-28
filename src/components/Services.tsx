/// <reference types="react/canary" />
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { bannerSizes } from "./PageBanner";
import { services, type ServiceKey } from "./services-data";
import Object3d from "./ui/Object3d";
import ObjectCard from "./ui/ObjectCard";
import Reveal from "./ui/Reveal";

/** The services, a card each. A card's object travels along to its page. */
export default async function Services({
  except,
  heading: Heading = "h3",
}: {
  except?: ServiceKey;
  heading?: "h2" | "h3";
}) {
  const t = await getTranslations("services");
  const shown = services.filter((service) => service.key !== except);

  return (
    <Reveal
      className={`grid gap-x-5 gap-y-30 pt-26 md:grid-cols-2 ${
        shown.length > 2 ? "lg:grid-cols-3" : ""
      }`}
    >
      {shown.map(({ key, href, object, tone }, i) => (
        <ObjectCard
          key={key}
          tone={tone}
          place={i}
          object={
            <ViewTransition name={`object-${key}`} share="object" default="none">
              <Object3d src={object} sizes={bannerSizes} className="h-auto w-full" />
            </ViewTransition>
          }
        >
          <Heading className="mt-auto text-[1.75rem] font-semibold leading-tight tracking-[-0.035em] text-ink">
            {/* The title is the link, stretched over the whole card. */}
            <Link
              href={href}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-3 focus-visible:after:outline-deep"
            >
              {t(`${key}.title`)}
            </Link>
          </Heading>
          <p className="mt-3 grow">{t(`${key}.desc`)}</p>
          <span aria-hidden className="mt-6">
            <span className="go size-13 bg-ink">
              <ArrowRight className="size-5.5" strokeWidth={2.25} />
            </span>
          </span>
        </ObjectCard>
      ))}
    </Reveal>
  );
}
