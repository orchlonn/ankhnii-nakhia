import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Achievements from "./Achievements";
import CTABanner from "./CTABanner";
import Highlights from "./Highlights";
import { PartnerGrid } from "./Partners";
import PhotoText from "./PhotoText";
import Reveal from "./Reveal";
import Stats from "./Stats";

const heading = "font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl";
const prose = "mt-5 max-w-prose leading-[1.8] sm:text-lg";

/** An overview: each part gives the gist and links to its own page. */
export default async function About() {
  const t = await getTranslations("about");
  const nav = await getTranslations("header.nav.aboutDropdown");
  const partners = await getTranslations("partners");

  const values = ["quality", "reliability", "responsibility", "accessibility"] as const;

  return (
    <div id="about">
      <section className="bg-white pt-16 sm:pt-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <h2 className={`${heading} text-balance sm:text-5xl`}>
              {t("heroTitle")} {t("heroHighlight")}
            </h2>
            <p className={prose}>{t("heroDescription")}</p>
            <Link href="/about/company" className="btn btn-quiet mt-8">
              {nav("company")}
            </Link>
          </Reveal>
          <Highlights />
        </div>
      </section>

      <Stats />

      <div id="ceo-message">
        <PhotoText tone="mist" flip image="/About Us/CEO message.png" alt={t("ceoMessage.name")}>
          <h2 className={heading}>{t("ceoMessage.title")}</h2>
          <p className={prose}>{t("ceoMessage.p1")}</p>
          <p className="mt-6 text-lg font-medium text-ink">{t("ceoMessage.name")}</p>
          <p>{t("ceoMessage.position")}</p>
          <Link href="/about/ceo-message" className="btn btn-light mt-8">
            {nav("ceoMessage")}
          </Link>
        </PhotoText>
      </div>

      <Achievements />

      <section id="mission-values" className="on-dark bg-forest py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal variant="group" className="grid gap-12 md:grid-cols-2 lg:gap-16">
            {(["mission", "vision"] as const).map((key) => (
              <div key={key}>
                <h2 className="font-serif text-3xl font-bold sm:text-4xl">{t(`${key}.title`)}</h2>
                <p className="mt-4 leading-[1.8] text-white/85 sm:text-lg">
                  {t(`${key}.description`)}
                </p>
              </div>
            ))}
          </Reveal>
          <Reveal
            variant="group"
            className="mt-14 grid gap-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((key) => (
              <div key={key}>
                <h3 className="font-serif text-xl font-semibold">{t(`values.${key}.title`)}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{t(`values.${key}.desc`)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="partners" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`${heading} mb-10`}>{partners("title")}</h2>
          <PartnerGrid />
        </div>
      </section>

      <div id="social-responsibility" className="pb-16 sm:pb-24">
        <PhotoText tone="mist" image="/About Us/Social responsibility/Paragraph 2 -1.JPG">
          <h2 className={heading}>{t("socialResponsibility.title")}</h2>
          <p className={prose}>{t("socialResponsibility.p1")}</p>
          <Link href="/about/social-responsibility" className="btn btn-light mt-8">
            {nav("socialResponsibility")}
          </Link>
        </PhotoText>
      </div>

      <CTABanner />
    </div>
  );
}
