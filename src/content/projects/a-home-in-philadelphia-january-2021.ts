import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-january-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-january-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-january-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-january-2021",
  title: "A Garden-Courtyard Condo — Philadelphia",
  description:
    "Photography of a condo with a cherry-cabinet kitchen and hardwood floors in a building with a landscaped courtyard in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-29",
      source: { system: "hdphotohub", siteId: 202330 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia condo in January 2021.",
    "The photos show a cherry-wood kitchen with stainless appliances, a sunny hardwood living space and a lush courtyard garden with a water feature.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bathroom with a cherry vanity and mirror"),
    image("main", "02-photo-02.jpg", "Kitchen with cherry cabinets, stainless refrigerator and courtyard view"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass-enclosed shower"),
    image("main", "04-photo-04.jpg", "Empty room with yellow walls and hardwood floors"),
    image("main", "05-photo-05.jpg", "Courtyard walkway with plantings"),
    image("main", "06-photo-06.jpg", "Courtyard garden with a linear water feature"),
    image("main", "07-photo-07.jpg", "Looking up at the courtyard between building wings"),
    image("main", "08-photo-08.jpg", "Modern condo building exterior on a sunny day"),
  ],
};
