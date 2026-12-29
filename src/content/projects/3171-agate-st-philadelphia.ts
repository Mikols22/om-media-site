import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3171-agate-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3171-agate-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3171-agate-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3171-agate-st-philadelphia",
  title: "3171 Agate St, Philadelphia",
  description:
    "Real estate photography of 3171 Agate St, a freshly renovated rowhome with soft blue walls, wood-look floors and a clawfoot tub in Philadelphia, PA, listed by Juliana Martell. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-22",
      source: { system: "hdphotohub", siteId: 545736 },
    },
  ],

  address: "3171 Agate St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3171 Agate St in April 2022.",
    "The photos show a bright, updated interior with stainless kitchen appliances, a private rear patio and a bathroom with a freestanding tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick and stone rowhomes on Agate Street"),
    image("main", "02-photo-02.jpg", "Living room with pale blue walls and wood-look floors"),
    image("main", "03-photo-03.jpg", "Open front room with double windows"),
    image("main", "04-photo-04.jpg", "Kitchen with a stainless refrigerator and range"),
    image("main", "05-photo-05.jpg", "Rear patio with fencing and a wood door"),
    image("main", "06-photo-06.jpg", "Bedroom with cream walls and wood-look floor"),
    image("main", "07-photo-07.jpg", "Bathroom with a clawfoot tub and white vanity"),
    image("main", "08-photo-08.jpg", "Basement with laundry machines and stairs"),
  ],
};
