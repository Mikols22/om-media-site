import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5937-carversville-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5937-carversville-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5937-carversville-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5937-carversville-rd-doylestown",
  title: "5937 Carversville Rd, Doylestown",
  description:
    "Real estate photography of 5937 Carversville Rd, a stone-and-shingle home with exposed beams, a stone fireplace and a flagstone patio in Doylestown, PA, listed by Valerie Patterson. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-11",
      source: { system: "hdphotohub", siteId: 224392 },
    },
  ],

  address: "5937 Carversville Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5937 Carversville Rd for Valerie Patterson in March 2021.",
    "The photos feature beamed ceilings, exposed stone walls, a wood-cabinet kitchen with a blue accent wall and a garden patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-shingle home along a country road"),
    image("main", "02-photo-02.jpg", "Living room with exposed beams, a stone fireplace and hardwood floors"),
    image("main", "03-photo-03.jpg", "Flagstone patio with a table among garden plantings"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, a blue accent wall and a beadboard ceiling"),
    image("main", "05-photo-05.jpg", "Bedroom with exposed beams, a stone wall and glass doors"),
    image("main", "06-photo-06.jpg", "Room with a large framed painting above a window-side desk"),
    image("main", "07-photo-07.jpg", "Red kettle on the stove against a slate tile backsplash"),
    image("main", "08-photo-08.jpg", "Side view of the home across a sunny lawn"),
  ],
};
