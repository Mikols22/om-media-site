import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/520-s-2nd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/520-s-2nd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/520-s-2nd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "520-s-2nd-st-philadelphia",
  title: "520 S 2nd St, Philadelphia",
  description:
    "Real estate photography of a residence at 520 S 2nd St in Society Hill, Philadelphia, PA, with skyline views and a cherry kitchen, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-06",
      source: { system: "hdphotohub", siteId: 1000033 },
    },
  ],

  address: "520 S 2nd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a warm living room with a red sofa, a cherry-wood kitchen with stainless appliances, a granite bath and views across Society Hill to the Center City skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with red sofa and patterned rug"),
    image("main", "02-photo-02.jpg", "Open living area with staircase and kitchen"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Window view over rooftops to the skyline"),
    image("main", "05-photo-05.jpg", "Bathroom with granite vanity and framed art"),
    image("main", "06-photo-06.jpg", "Rooftop view of the Philadelphia skyline"),
    image("main", "07-photo-07.jpg", "Brick building entrance on the street"),
    image("main", "08-photo-08.jpg", "Kitchen with cherry cabinetry and dark counters"),
  ],
};
