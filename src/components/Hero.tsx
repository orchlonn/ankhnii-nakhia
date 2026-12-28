import type { CSSProperties } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function Hero() {
  const t = await getTranslations("hero");
  const nav = await getTranslations("header.nav");

  return (
    <section id="hero" className="overflow-hidden bg-mist">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[min(calc(100svh-72px),760px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:px-8">
        <div>
          <h1 className="font-serif text-[2.6rem] font-bold leading-[1.1] text-ink sm:text-6xl xl:text-7xl">
            {t("titleHighlight")
              .trim()
              .split(/(?<=\.)\s+/)
              .map((phrase, i) => (
                <span key={phrase} className="enter-rise block" style={order(i)}>
                  {phrase}{" "}
                </span>
              ))}
          </h1>
          <p
            className="enter-rise mt-6 max-w-md text-lg leading-relaxed sm:text-xl"
            style={order(3)}
          >
            {t("titleLine1")}
          </p>
          <div
            className="enter-rise mt-9 flex flex-col gap-3 sm:flex-row"
            style={order(4)}
          >
            <Link href="/contact" className="btn btn-primary">
              {t("contactButton")}
            </Link>
            <Link href="/services" className="btn btn-quiet">
              {nav("services")}
            </Link>
          </div>
        </div>

        <div className="leaf enter-unfurl relative aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
          <Image
            src="/Home/Starting photo.png"
            alt=""
            fill
            preload
            sizes="(min-width: 1280px) 660px, (min-width: 1024px) 52vw, 100vw"
            className="object-cover object-[30%_50%]"
          />
        </div>
      </div>
    </section>
  );
}
