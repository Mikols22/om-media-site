import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1704-folsom-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1704-folsom-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1704-folsom-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1704-folsom-st-philadelphia",
  title: "1704 Folsom St, Philadelphia",
  description:
    "Real estate photography of 1704 Folsom St, a modern townhome with a garage and skyline views in Philadelphia, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-07",
      source: { system: "hdphotohub", siteId: 386462 },
    },
  ],

  address: "1704 Folsom St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1704 Folsom St for Martin Millner in October 2021. The listing shows a modern townhome with rich hardwood floors, a kitchen with stainless appliances, a wet bar and a private garage, with sweeping views of the Center City skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Center City skyline seen from above the neighbourhood"),
    image("main", "02-photo-02.jpg", "Living room with a grey sectional and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless appliances and grey cabinets"),
    image("main", "04-photo-04.jpg", "Bedroom with hardwood floors and a desk"),
    image("main", "05-photo-05.jpg", "Wet bar with floating shelves and a beverage fridge"),
    image("main", "06-photo-06.jpg", "Sitting room with two recliners"),
    image("main", "07-photo-07.jpg", "Bathroom with a tub and patterned shower curtain"),
    image("main", "08-photo-08.jpg", "Private garage with a parked car"),
  ],
};
