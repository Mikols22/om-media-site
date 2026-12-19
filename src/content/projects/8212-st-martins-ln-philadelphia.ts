import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8212-st-martins-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8212-st-martins-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8212-st-martins-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8212-st-martins-ln-philadelphia",
  title: "8212 St Martins Ln, Philadelphia",
  description:
    "A white-painted colonial estate in Chestnut Hill beside a golf course — formal rooms, a pool under columned porches, and gardens shot in two seasons.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "Spring",
      date: "2025-03-03",
      source: { system: "hdphotohub", siteId: 2009263 },
    },
    {
      id: "shoot-2",
      label: "Winter",
      date: "2025-02-07",
      source: { system: "hdphotohub", siteId: 1966827 },
    },
  ],

  address: "8212 St Martins Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house sits beside a golf course, which the aerials make plain, and was shot twice: in winter for the interiors and the bones of the garden, and again in spring when the planting and the pool came to life.",
    "Inside, the rooms are formal and bright — a curving stair, a dining room and living room with fireplaces, a big white kitchen and a library — and the colonnaded porch at the back runs the length of the pool terrace.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and the golf course beyond"),
    image("main", "02-aerial-garden.jpg", "The house and its gardens from the air"),
    image("main", "03-front.jpg", "The white-painted front"),
    image("main", "04-spring.jpg", "The house in spring"),
    image("main", "05-pool.jpg", "The pool and the colonnade"),
    image("main", "06-pool-terrace.jpg", "The pool terrace"),
    image("shoot-2", "01-stair.jpg", "The curving stair"),
    image("shoot-2", "02-dining.jpg", "The dining room"),
    image("shoot-2", "03-living-room.jpg", "The living room"),
    image("shoot-2", "04-library.jpg", "The library"),
    image("shoot-2", "05-kitchen.jpg", "The kitchen"),
    image("shoot-2", "06-primary-bedroom.jpg", "The primary bedroom"),
  ],
};
