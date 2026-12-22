import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1326-s-chadwick-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1326-s-chadwick-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1326-s-chadwick-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1326-s-chadwick-st-philadelphia",
  title: "1326 S Chadwick St, Philadelphia",
  description:
    "Real estate photography of 1326 S Chadwick St, a modern townhome with a roof deck and skyline views in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-06",
      source: { system: "hdphotohub", siteId: 1509656 },
    },
  ],

  address: "1326 S Chadwick St, Philadelphia, PA",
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
    "OM Media photographed 1326 S Chadwick St in June 2024.",
    "The photos show a modern townhome façade, an open living room with wood floors and a sleek staircase, a stone-tiled bath, a navy nursery, a roof deck with city skyline views and a kitchen with an island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of modern townhomes on a city street"),
    image("main", "02-photo-02.jpg", "Living room with wood floors and a modern staircase"),
    image("main", "03-photo-03.jpg", "Bathroom with stone tile and a glass shower"),
    image("main", "04-photo-04.jpg", "Nursery with a navy accent wall and white crib"),
    image("main", "05-photo-05.jpg", "Roof deck with views of the city skyline"),
    image("main", "06-photo-06.jpg", "Walk-in closet with hanging clothes and shoes"),
    image("main", "07-photo-07.jpg", "Finished lower level with a patterned rug"),
    image("main", "08-photo-08.jpg", "Kitchen with wood cabinets, stainless appliances and an island"),
  ],
};
