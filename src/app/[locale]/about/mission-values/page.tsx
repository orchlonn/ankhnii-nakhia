import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import PhotoText from "@/components/PhotoText";
import { getTranslations } from "next-intl/server";

const sections = [
  { key: "mission", image: "/About Us/Mission and Values/Mission.jpg" },
  { key: "vision", image: "/About Us/Mission and Values/Vision.png" },
  { key: "valuesSection", image: "/About Us/Mission and Values/Values.jpeg" },
] as const;

export default async function MissionValuesPage() {
  const t = await getTranslations("about");

  return (
    <PageMain>
      <PageBanner title={`${t("mission.title")} & ${t("vision.title")}`} />
      {sections.map((section, i) => (
        <PhotoText
          key={section.key}
          image={section.image}
          flip={i % 2 === 1}
          tone={i % 2 === 1 ? "mist" : "white"}
        >
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">
            {t(`${section.key}.title`)}
          </h2>
          <p className="mt-5 max-w-prose text-lg leading-[1.8]">
            {t(`${section.key}.description`)}
          </p>
        </PhotoText>
      ))}
    </PageMain>
  );
}
