import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { building, counter, healthDayPhotos, stockroom } from "@/photos";
import Cross from "./ui/Cross";

/** "Чанар. Итгэл. Эрүүл ирээдүй." sets one word to a line, and never strands a short one. */
function toLines(headline: string) {
  const lines: string[] = [];
  for (const word of headline.split(" ")) {
    const last = lines.at(-1);
    if (last !== undefined && last.length < 3) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

export default async function Hero() {
  const t = await getTranslations("hero");
  const photos = await getTranslations("photos");

  return (
    <section className="relative flex bg-sky lg:min-h-[min(100svh,64rem)]">
      <div className="shell flex flex-col items-start gap-10 pb-12 pt-26 min-[56rem]:flex-row min-[56rem]:items-center min-[56rem]:justify-between lg:gap-6 lg:pb-5 lg:pt-28">
        <div className="shrink-0 min-[56rem]:w-[38%]">
          <h1 className="grid text-hero text-ink">
            {toLines(t("titleHighlight")).map((line, i) => (
              <span key={line} className="line-mask block">
                <span className="block whitespace-nowrap" style={{ "--i": i } as CSSProperties}>
                  {line}{" "}
                </span>
              </span>
            ))}
          </h1>
          <div className="arrive [--delay:450ms]">
            <p className="mt-5 max-w-sm text-lg leading-normal text-ink sm:text-xl lg:mt-7">
              {t("titleLine1")}
            </p>
            <Link href="/contact" className="btn btn-brand mt-7 lg:mt-8">
              {t("contactButton")}
              <ArrowRight aria-hidden className="arrow size-5" />
            </Link>
          </div>
        </div>
        <Cross
          className="w-full max-w-[34rem] self-center min-[56rem]:w-[min(56%,calc(100svh-9.25rem),54rem)] min-[56rem]:max-w-none"
          photos={{
            top: { photo: building, alt: photos("building"), focus: "22% 0" },
            right: { photo: stockroom, alt: photos("stockroom"), focus: "75% 0" },
            bottom: { photo: healthDayPhotos[2], alt: photos("healthDay"), focus: "50% 60%" },
            left: { photo: counter, alt: photos("counter"), focus: "55% 0" },
          }}
        />
      </div>
    </section>
  );
}
