import { getTranslations } from "next-intl/server";
import Reveal from "./Reveal";

const branches = [
  "ankhnyNakhia",
  "azynNakhia1",
  "azynNakhia2",
  "shineNakhia",
  "azKids",
  "supply",
] as const;

export default async function Products() {
  const t = await getTranslations("products");

  return (
    <section id="products" className="bg-white py-16 sm:py-24">
      <Reveal
        variant="group"
        className="mx-auto grid max-w-7xl gap-x-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:gap-x-16 lg:px-8"
      >
        {branches.map((key) => (
          <div key={key} className="border-t border-line py-7">
            <h2 className="font-serif text-2xl font-semibold text-ink">{t(`${key}.name`)}</h2>
            <p className="mt-2 leading-relaxed">{t(`${key}.desc`)}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
