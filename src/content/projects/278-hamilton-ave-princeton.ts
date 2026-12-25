import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/278-hamilton-ave-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/278-hamilton-ave-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/278-hamilton-ave-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "278-hamilton-ave-princeton",
  title: "278 Hamilton Ave, Princeton",
  description:
    "Real estate photography of 278 Hamilton Ave, a cottage with a white kitchen, hardwood floors and a leafy yard in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-19",
      source: { system: "hdphotohub", siteId: 1011170 },
    },
  ],

  address: "278 Hamilton Ave, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Princeton listing in June 2023.",
    "The photos show a charming home behind mature trees, a green yard, a white kitchen with stainless appliances, sunny rooms with hardwood floors and a finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home behind mature trees with driveway"),
    image("main", "02-photo-02.jpg", "Green backyard with trees"),
    image("main", "03-photo-03.jpg", "Detached garage beside the house"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bright room with hardwood floors and windows"),
    image("main", "06-photo-06.jpg", "Bedroom with sloped ceiling and hardwood floor"),
    image("main", "07-photo-07.jpg", "Wood-panelled hallway with red door"),
    image("main", "08-photo-08.jpg", "Finished lower level with carpet"),
  ],
};
