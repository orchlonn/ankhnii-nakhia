import { distributionPhotos, healthDayPhotos, pharmacyPhotos } from "@/photos";
import type { Tone } from "./ui/Capsule";

/** The services, in the order they are listed everywhere. Texts are under `services.<key>`. */
export const services = [
  {
    key: "distributionCenter",
    href: "/services/distribution",
    photo: distributionPhotos[0],
    focus: "60% 40%",
    tone: "brand",
    arrow: "bg-sprout text-ink",
  },
  {
    key: "pharmacy",
    href: "/services/pharmacy",
    photo: pharmacyPhotos[0],
    focus: "50% 50%",
    tone: "sprout",
    arrow: "bg-forest text-white",
  },
  {
    key: "childrenHospital",
    href: "/services/children-hospital",
    // The hospital's own photos are too small for this size.
    photo: healthDayPhotos[2],
    focus: "50% 70%",
    tone: "skyDeep",
    arrow: "bg-brand text-white",
  },
] as const satisfies readonly {
  key: string;
  href: string;
  photo: unknown;
  focus: string;
  tone: Tone;
  arrow: string;
}[];

export type ServiceKey = (typeof services)[number]["key"];
