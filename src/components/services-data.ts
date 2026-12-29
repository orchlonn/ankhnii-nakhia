import { bear, box, cross } from "@/objects";

/** The services, in the order they are listed. Texts are under `services.<key>`. */
export const services = [
  {
    key: "pharmacy",
    href: "/services/pharmacy",
    object: cross,
    tone: "mint",
  },
  {
    key: "distributionCenter",
    href: "/services/distribution",
    object: box,
    tone: "lime",
  },
  {
    key: "childrenHospital",
    href: "/services/children-hospital",
    object: bear,
    tone: "amber",
  },
] as const;

export type ServiceKey = (typeof services)[number]["key"];
