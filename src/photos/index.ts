// The site's photos, resized and re-encoded as WebP from the originals in
// public/. Imported rather than linked, so that ui/Photo knows their size, has
// a tiny preview to show, and browsers can keep them for good.
import awards from "./awards.webp";
import building from "./building.webp";
import center1 from "./center-1.webp";
import center2 from "./center-2.webp";
import center3 from "./center-3.webp";
import center4 from "./center-4.webp";
import ceo from "./ceo.webp";
import clipboard from "./clipboard.webp";
import company1 from "./company-1.webp";
import company2 from "./company-2.webp";
import company3 from "./company-3.webp";
import conference1 from "./conference-1.webp";
import conference2 from "./conference-2.webp";
import conference3 from "./conference-3.webp";
import conference4 from "./conference-4.webp";
import conference5 from "./conference-5.webp";
import conference6 from "./conference-6.webp";
import conference7 from "./conference-7.webp";
import counter from "./counter.webp";
import healthDay1 from "./health-day-1.webp";
import healthDay2 from "./health-day-2.webp";
import healthDay3 from "./health-day-3.webp";
import healthDay4 from "./health-day-4.webp";
import healthDay5 from "./health-day-5.webp";
import healthDay6 from "./health-day-6.webp";
import hospital1 from "./hospital-1.webp";
import hospital2 from "./hospital-2.webp";
import hospital3 from "./hospital-3.webp";
import parade1 from "./parade-1.webp";
import parade2 from "./parade-2.webp";
import pharmacy1 from "./pharmacy-1.webp";
import pharmacy2 from "./pharmacy-2.webp";
import pharmacy3 from "./pharmacy-3.webp";
import pharmacy4 from "./pharmacy-4.webp";
import pharmacy5 from "./pharmacy-5.webp";
import pharmacy6 from "./pharmacy-6.webp";
import pharmacy7 from "./pharmacy-7.webp";
import pharmacy8 from "./pharmacy-8.webp";
import pharmacy9 from "./pharmacy-9.webp";
import shelves from "./shelves.webp";
import stockroom from "./stockroom.webp";
import team from "./team.webp";
import values from "./values.webp";
import alphaPharma from "./partners/alpha-pharma.webp";
import beatexpharm from "./partners/beatexpharm.webp";
import daiTin from "./partners/dai-tin.webp";
import dkPharma from "./partners/dk-pharma.webp";
import eloge from "./partners/eloge.webp";
import hadiphar from "./partners/hadiphar.webp";
import healthline from "./partners/healthline.webp";
import nizhpharm from "./partners/nizhpharm.webp";
import truongTho from "./partners/truong-tho.webp";
import vacopharm from "./partners/vacopharm.webp";

export {
  awards,
  building,
  ceo,
  clipboard,
  counter,
  shelves,
  stockroom,
  team,
  values,
};

export const companyPhotos = [company1, company3, team, company2];
export const conferencePhotos = [
  conference2,
  conference1,
  conference3,
  conference6,
  conference4,
  conference7,
  conference5,
];
export const healthDayPhotos = [
  healthDay1,
  healthDay3,
  healthDay2,
  healthDay4,
  healthDay5,
  healthDay6,
];
export const paradePhotos = [parade1, parade2];

export const distributionPhotos = [center1, center4, center3, center2];
export const pharmacyPhotos = [
  pharmacy1,
  pharmacy8,
  pharmacy2,
  pharmacy4,
  pharmacy7,
  pharmacy5,
  pharmacy3,
  pharmacy6,
  pharmacy9,
];
export const hospitalPhotos = [hospital1, hospital2, hospital3];

export const partners = [
  { name: "Truong Tho", logo: truongTho },
  { name: "Нижфарм", logo: nizhpharm },
  { name: "DK Pharma", logo: dkPharma },
  { name: "Dai Tin", logo: daiTin },
  { name: "Hadiphar", logo: hadiphar },
  { name: "Eloge", logo: eloge },
  { name: "Healthline", logo: healthline },
  { name: "Alpha Pharma", logo: alphaPharma },
  { name: "Beatexpharm", logo: beatexpharm },
  { name: "Vacopharm", logo: vacopharm },
];
