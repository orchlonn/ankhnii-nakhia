import PageBanner from "@/components/PageBanner";
import PageMain from "@/components/PageMain";
import ImageCarousel from "@/components/ImageCarousel";
import PhotoText from "@/components/PhotoText";
import { getTranslations } from "next-intl/server";

const section1Images = [1, 2, 4, 5, 6, 7, 8].map(
  (n) => `/About Us/Social responsibility/Paragraph 1 -${n}.JPG`
);

const section2Images = Array.from({ length: 6 }, (_, i) =>
  `/About Us/Social responsibility/Paragraph 2 -${i + 1}.JPG`
);

const section3Images = [
  "/About Us/Social responsibility/Paragraph 3 -1 .JPG",
  "/About Us/Social responsibility/Paragraph 3 -2.JPG",
];

export default async function SocialResponsibilityPage() {
  const t = await getTranslations("about.socialResponsibility");

  return (
    <PageMain>
      <PageBanner
        title={t("title")}
        image="/About Us/Social responsibility/Paragraph 2 -1.JPG"
      />
      <PhotoText media={<ImageCarousel images={section1Images} alt={t("title")} />}>
        <div className="max-w-prose space-y-5 text-lg leading-[1.8]">
          <p>{t("p1")}</p>
          <p>{t("p1b")}</p>
        </div>
      </PhotoText>
      <PhotoText
        flip
        tone="mist"
        media={<ImageCarousel images={section2Images} alt={t("title")} />}
      >
        <p className="max-w-prose text-lg leading-[1.8]">{t("p2")}</p>
      </PhotoText>
      <PhotoText media={<ImageCarousel images={section3Images} alt={t("title")} />}>
        <p className="max-w-prose text-lg leading-[1.8]">{t("p3")}</p>
      </PhotoText>
    </PageMain>
  );
}
