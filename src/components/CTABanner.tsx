import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";

export default async function CTABanner() {
  const t = await getTranslations("ctaBanner");

  return (
    <section className="bg-white pb-16 sm:pb-24">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="leaf on-dark flex flex-col items-start justify-between gap-8 bg-pine px-8 py-12 sm:px-14 sm:py-16 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/90 sm:text-lg">
              {t("description")}
            </p>
          </div>
          <Link href="/contact" className="btn btn-light shrink-0">
            {t("button")}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
