import { getTranslations } from "next-intl/server";
import { capsuleLime, softgel, tabletWhite } from "@/objects";
import PillBand from "./PillBand";

const values = [
  { key: "quality", object: tabletWhite },
  { key: "affordability", object: capsuleLime },
  { key: "reliability", object: softgel },
] as const;

/** What a customer can count on. */
export default async function Values() {
  const t = await getTranslations("values");

  return (
    <PillBand
      items={values.map(({ key, object }) => ({
        object,
        title: t(`${key}.title`),
        text: t(`${key}.desc`),
      }))}
    />
  );
}
