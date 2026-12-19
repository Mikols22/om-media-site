import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-w-bells-mill-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-w-bells-mill-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-w-bells-mill-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "11-w-bells-mill-rd-philadelphia",
  title: "11 W Bells Mill Rd, Philadelphia",
  description:
    "A stone colonial in Chestnut Hill with a green library, a beamed kitchen, a screened porch and a pool in its garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-04-03",
      source: { system: "hdphotohub", siteId: 2009669 },
    },
  ],

  address: "11 W Bells Mill Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic Chestnut Hill house photographed in spring with the gardens coming in. Inside, it is traditional and colourful: a library in deep green, a beamed kitchen, a stair that spirals up three floors. Outside, a screened porch, a courtyard terrace and a pool.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone colonial in spring"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-library.jpg", "The library in green"),
    image("main", "06-kitchen.jpg", "The kitchen under timber beams"),
    image("main", "07-stair.jpg", "The stair from above"),
    image("main", "08-porch.jpg", "The screened porch"),
    image("main", "09-pool.jpg", "The pool"),
    image("main", "10-terrace.jpg", "The courtyard terrace"),
  ],
};
