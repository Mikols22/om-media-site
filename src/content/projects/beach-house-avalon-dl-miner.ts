import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-avalon-dl-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-avalon-dl-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-avalon-dl-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-avalon-dl-miner",
  title: "A Beach House — Avalon (D.L. Miner)",
  description:
    "A D.L. Miner Construction house in Avalon — double porches out front, pale oak and woven textures inside, and a plunge pool in the yard.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-09-21",
      source: { system: "hdphotohub", siteId: 746770 },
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
    "The front of the house is two deep porches, one above the other, and it is shot square on to show how they stack. Inside, the build is all pale oak — floors, beams in a grid over the great room, a stair in black steel and oak — with woven pendants throughout.",
    "The bunk room with its oak ladders and the plunge pool in the side yard are the two frames a summer renter will remember, so both are in.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its double porches"),
    image("main", "02-great-room.jpg", "The great room under a grid of oak beams"),
    image("main", "03-kitchen.jpg", "The kitchen island and woven pendants"),
    image("main", "04-dining.jpg", "The round dining table by the windows"),
    image("main", "05-beams.jpg", "Oak beams in the ceiling"),
    image("main", "06-stair.jpg", "The black steel and oak stair"),
    image("main", "07-bunk-room.jpg", "A bunk room with oak ladders"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-vanity.jpg", "An oak vanity with brass fittings"),
    image("main", "10-plunge-pool.jpg", "The plunge pool and outdoor room"),
  ],
};
