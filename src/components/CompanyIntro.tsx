import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";

export default async function CompanyIntro() {
  const t = await getTranslations("companyIntro");
  const nav = await getTranslations("header.nav.aboutDropdown");

  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal variant="leaf">
          <div className="leaf relative aspect-[4/3] overflow-hidden">
            <Image
              src="/Home/About us in home photo.png"
              alt=""
              fill
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-5 max-w-prose text-base leading-[1.8] sm:text-lg">
            {t("description")}
          </p>
          <Link href="/about/company" className="btn btn-quiet mt-8">
            {nav("company")}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
