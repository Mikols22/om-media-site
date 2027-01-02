import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2214-madison-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2214-madison-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2214-madison-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2214-madison-square-philadelphia",
  title: "2214 Madison Square, Philadelphia",
  description:
    "Real estate photography of 2214 Madison Square, a red-brick rowhome with an arched entry, white kitchen and finished lower level in Philadelphia, PA, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-19",
      source: { system: "hdphotohub", siteId: 219186 },
    },
  ],

  address: "2214 Madison Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2214 Madison Square for Caryn Black in March 2021.",
    "The photos show a classic arched wooden door, a fireplace living room, a white kitchen with subway tile and a private patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick rowhomes on a tree-lined block"),
    image("main", "02-photo-02.jpg", "Arched wooden front door with a transom"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, wall-mounted TV and hardwood floors"),
    image("main", "04-photo-04.jpg", "Dining area with a chandelier and view into the kitchen"),
    image("main", "05-photo-05.jpg", "White kitchen with subway tile and stainless appliances"),
    image("main", "06-photo-06.jpg", "Staircase beside a dining nook with a round mirror"),
    image("main", "07-photo-07.jpg", "Finished lower level with laundry and stairs"),
    image("main", "08-photo-08.jpg", "Small rear patio with a bistro set"),
  ],
};
