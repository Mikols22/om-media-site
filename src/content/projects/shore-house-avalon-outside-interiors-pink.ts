import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-avalon-outside-interiors-pink";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-avalon-outside-interiors-pink/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-avalon-outside-interiors-pink.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-avalon-outside-interiors-pink",
  title: "A Playful Shore House — Avalon",
  description:
    "Interiors by Outside Interiors in an Avalon shore house — woven pendants, white oak panelling, a pink fridge and striped poolside furniture.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-03-31",
      source: { system: "hdphotohub", siteId: 486096 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "This is the designers having fun: a pink retro fridge against navy cabinetry, peach and rattan in a girl's bedroom, a sculptural hand chair, striped upholstery by the pool. The bones are calm — white walls, white oak, woven pendants — so the colour lands where it is meant to.",
    "The primary bath, wrapped in white oak with a marble tub, is the most grown-up room in the house, and it is shot to show the warmth of the wood against the stone.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its double porches"),
    image("main", "02-kitchen.jpg", "The kitchen under woven pendants"),
    image("main", "03-living-room.jpg", "The living room in green and blue"),
    image("main", "04-porch.jpg", "The covered porch"),
    image("main", "05-pool.jpg", "The pool and pool house"),
    image("main", "06-pool-house.jpg", "Striped seating in the pool house"),
    image("main", "07-bedroom.jpg", "A bedroom in peach and rattan"),
    image("main", "08-pink-fridge.jpg", "A pink fridge in navy cabinetry"),
    image("main", "09-bath.jpg", "The bath wrapped in white oak"),
    image("main", "10-hand-chair.jpg", "A sculptural hand chair"),
  ],
};
