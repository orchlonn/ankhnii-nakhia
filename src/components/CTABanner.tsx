import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { pile } from "@/objects";
import Object3d from "./ui/Object3d";
import Reveal from "./ui/Reveal";

/**
 * The last word of a page: a heap of medicine and one thing to do. The footer
 * slides over its lower edge, so it has to be the last thing in the page.
 */
export default async function CTABanner({
  title,
  description,
  action,
}: {
  title?: string;
  description?: string;
  /** The button, if it is not the one to the contact page. */
  action?: { label: string; href: string };
}) {
  const t = await getTranslations("ctaBanner");

  return (
    <div className="px-(--frame) pt-24 lg:pt-36">
      <section className="on-dark relative -mb-(--radius-panel) overflow-clip rounded-t-panel bg-sea pb-(--radius-panel) text-foam">
        <div className="fade-up absolute inset-x-0 bottom-0 h-108 lg:h-full">
          <Object3d
            src={pile}
            sizes="(min-width: 64rem) 100vw, 260vw"
            className="zoom size-full object-cover object-[77%_50%] lg:object-[45%_50%]"
          />
        </div>
        {/* Keeps the words readable where the heap's light ground reaches under them. */}
        <div className="absolute inset-0 hidden bg-linear-to-r from-sea-dark from-15% to-transparent to-62% lg:block" />
        <Reveal className="panel-shell relative pb-84 pt-14 lg:py-[clamp(4rem,9vw,8.5rem)]">
          <h2 className="enter text-[clamp(2.6rem,5.2vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white lg:max-w-[46vw]">
            {title ?? t("title")}
          </h2>
          <p
            className="enter mt-6 max-w-[30rem] text-lg leading-relaxed"
            style={{ "--i": 1 } as CSSProperties}
          >
            {description ?? t("description")}
          </p>
          <div className="enter mt-8" style={{ "--i": 2 } as CSSProperties}>
            {action ? (
              <a href={action.href} className="btn btn-white">
                {action.label}
              </a>
            ) : (
              <Link href="/contact" className="btn btn-white">
                {t("button")}
              </Link>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
