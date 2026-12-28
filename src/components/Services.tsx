import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";

export default async function Services() {
  const t = await getTranslations("services");

  const services = [
    {
      href: "/services/distribution",
      image: "/Our services/distribution/Pharmaceutical Distribution Center-1.JPG",
      title: t("distributionCenter.title"),
      desc: t("distributionCenter.desc"),
    },
    {
      href: "/services/pharmacy",
      image: "/Our services/pharmacy/Pharmacy-1.JPG",
      title: t("pharmacy.title"),
      desc: t("pharmacy.desc"),
    },
    {
      href: "/services/children-hospital",
      image: "/Our services/hospital/Childrens hospital-1.jpg",
      title: t("childrenHospital.title"),
      desc: t("childrenHospital.desc"),
    },
  ];

  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="group" className="grid gap-12 md:grid-cols-3 md:gap-8">
          {services.map((service) => (
            <Link key={service.href} href={service.href} className="zoom group block">
              <div className="leaf-sm relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 390px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h2 className="mt-6 font-serif text-2xl font-semibold leading-snug text-ink">
                {service.title}
              </h2>
              <p className="mt-3 leading-relaxed">{service.desc}</p>
              <span className="link-line mt-4 inline-block py-1 font-medium text-pine">
                {t("learnMore")}
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
