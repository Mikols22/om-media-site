import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-margate-outside-interiors";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-margate-outside-interiors/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-margate-outside-interiors.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-margate-outside-interiors",
  title: "A Beach House — Margate",
  description:
    "Interiors by Outside Interiors in a modern beach house in Margate — navy velvet, pale oak and a glass stair, with the ocean through every window.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-10-07",
      source: { system: "hdphotohub", siteId: 747369 },
    },
  ],

  locality: "Margate City, NJ",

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
    "A modern house right on the beach, and every room is set up to look at it. The designers used deep navy upholstery against white walls and pale oak, so the rooms stay grounded against the bright light off the water. The frames are taken with the windows in, exposed to hold the ocean.",
    "The glass and oak stair is the piece of architecture worth a close look, and the small styling details — glassware on the bar, a coral on the table — finish the set.",
  ],

  images: [
    image("main", "01-house.jpg", "The house from the street"),
    image("main", "02-balcony.jpg", "A balcony over the beach"),
    image("main", "03-living-room.jpg", "Living room in navy facing the ocean"),
    image("main", "04-fireplace-wall.jpg", "The living room and its marble fireplace wall"),
    image("main", "05-kitchen.jpg", "The kitchen island with the ocean beyond"),
    image("main", "06-dining.jpg", "Dining table and chandelier"),
    image("main", "07-stair.jpg", "The glass and oak stair"),
    image("main", "08-bedroom.jpg", "A bedroom with a sculptural pendant"),
    image("main", "09-den.jpg", "A den in blue and white facing the beach"),
    image("main", "10-bar-detail.jpg", "Glassware against blue tile"),
  ],
};
