import Image from "next/image";
import { getTranslations } from "next-intl/server";
import Marquee from "./Marquee";
import Reveal from "./Reveal";

const partners = [
  { name: "Truong Tho", logo: "/About Us/Partners/logo-1.png" },
  { name: "Нижфарм", logo: "/About Us/Partners/logo-14.jpeg" },
  { name: "DK Pharma", logo: "/About Us/Partners/logo-4.png" },
  { name: "Dai Tin", logo: "/About Us/Partners/logo-5.png" },
  { name: "Hadiphar", logo: "/About Us/Partners/logo-6.jpg" },
  { name: "Eloge", logo: "/About Us/Partners/logo-7.jpg" },
  { name: "Healthline", logo: "/About Us/Partners/logo-13.png" },
  { name: "Alpha Pharma", logo: "/About Us/Partners/logo-9.png" },
  { name: "Beatexpharm", logo: "/About Us/Partners/logo-10.jpeg" },
  { name: "Vacopharm", logo: "/About Us/Partners/logo-12.png" },
];

function PartnerCard({ partner }: { partner: { name: string; logo: string } }) {
  return (
    <div className="flex h-full flex-col items-center gap-3 text-center">
      <div className="leaf-sm relative h-32 w-full border border-line bg-white">
        <Image
          src={partner.logo}
          alt=""
          fill
          sizes="240px"
          className="object-contain p-6"
        />
      </div>
      <span className="font-medium text-ink">{partner.name}</span>
    </div>
  );
}

export function PartnerGrid() {
  return (
    <Reveal
      variant="group"
      className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5"
    >
      {partners.map((partner) => (
        <PartnerCard key={partner.name} partner={partner} />
      ))}
    </Reveal>
  );
}

/** Heading plus a moving strip of partner logos, for the home page. */
export default async function Partners() {
  const t = await getTranslations("partners");

  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24">
      <Reveal className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 text-lg">{t("subtitle")}</p>
      </Reveal>
      <Marquee>
        {partners.map((partner) => (
          <div key={partner.name} className="w-56 shrink-0 pr-5">
            <PartnerCard partner={partner} />
          </div>
        ))}
      </Marquee>
    </section>
  );
}
