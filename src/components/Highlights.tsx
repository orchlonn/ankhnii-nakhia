import { Award, Building2, HeartPulse, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Reveal from "./Reveal";

export default async function Highlights({ className }: { className?: string }) {
  const t = await getTranslations("about.highlights");

  const items = [
    { icon: Award, title: t("standard.title"), desc: t("standard.desc") },
    { icon: Building2, title: t("sixBranches.title"), desc: t("sixBranches.desc") },
    { icon: Users, title: t("team.title"), desc: t("team.desc") },
    { icon: HeartPulse, title: t("insurance.title"), desc: t("insurance.desc") },
  ];

  return (
    <Reveal variant="group" className={className}>
      {items.map((item) => (
        <div key={item.title} className="flex gap-4 border-b border-line py-5 first:pt-0 last:border-0">
          <item.icon className="mt-0.5 size-6 shrink-0 text-pine" strokeWidth={1.5} aria-hidden />
          <div>
            <h3 className="text-lg font-medium text-ink">{item.title}</h3>
            <p className="mt-1 leading-relaxed">{item.desc}</p>
          </div>
        </div>
      ))}
    </Reveal>
  );
}
