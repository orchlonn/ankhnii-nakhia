import { BadgeCheck, Tag, Truck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Reveal from "./Reveal";

export default async function Values() {
  const t = await getTranslations("values");

  const values = [
    { icon: BadgeCheck, title: t("quality.title"), desc: t("quality.desc") },
    { icon: Tag, title: t("affordability.title"), desc: t("affordability.desc") },
    { icon: Truck, title: t("reliability.title"), desc: t("reliability.desc") },
  ];

  return (
    <section className="on-dark bg-forest py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="group" className="grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-16">
          {values.map((item) => (
            <div key={item.title}>
              <item.icon className="size-9 text-leaf-soft" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-5 font-serif text-2xl font-semibold leading-snug">
                {item.title}
              </h2>
              <p className="mt-3 leading-relaxed text-white/80">{item.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
