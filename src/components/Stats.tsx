import { getTranslations } from "next-intl/server";
import StatList from "./StatList";

export default async function Stats() {
  const t = await getTranslations("stats");

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StatList
          stats={[
            { value: t("founded.value"), label: t("founded.label"), isYear: true },
            { value: t("experience.value"), label: t("experience.label") },
            { value: t("branches.value"), label: t("branches.label") },
            { value: t("staff.value"), label: t("staff.label") },
            { value: t("medicines.value"), label: t("medicines.label") },
          ]}
        />
      </div>
    </section>
  );
}
