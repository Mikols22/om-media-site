import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-avalon-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-avalon-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-avalon-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-avalon-miner",
  title: "A Beach House — Avalon",
  description:
    "Interior photography of a beach house in Avalon, NJ, built by D.L. Miner Construction, featuring a sculptural spiral stair, a white kitchen and calm coastal bedrooms. Photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-04",
      source: { system: "hdphotohub", siteId: 563724 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this D.L. Miner Construction beach house in May 2022.",
    "The photos highlight a dramatic stairwell seen from below, white shiplap ceilings, a long dining table and serene twin and queen bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Looking up a square spiral staircase toward a round skylight"),
    image("main", "02-photo-02.jpg", "White shiplap ceiling with a modern ceiling fan"),
    image("main", "03-photo-03.jpg", "Dining area with a long wood table and staircase beyond"),
    image("main", "04-photo-04.jpg", "White kitchen with a range hood, subway tile and industrial pendants"),
    image("main", "05-photo-05.jpg", "Bedroom with a white bed, coastal rug and ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with twin rattan pendant lights"),
    image("main", "07-photo-07.jpg", "Bright bedroom with twin beds under a window"),
    image("main", "08-photo-08.jpg", "Grey cabinetry with brass hardware and a coastal accent"),
  ],
};
