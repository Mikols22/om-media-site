import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-and-bath-furlong-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-and-bath-furlong-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-and-bath-furlong-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-and-bath-furlong-gemmi",
  title: "A Kitchen & Bath — Furlong",
  description:
    "A Gemmi Construction renovation in Furlong — a kitchen with a blue pantry wall, a sunroom dining room, and a remodelled bath.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-09-28",
      source: { system: "hdphotohub", siteId: 1136116 },
    },
  ],

  locality: "Furlong, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "The kitchen runs long and narrow and ends in a wall of blue cabinetry with a walnut counter, so it is shot down its length to end on that wall, and close on the walnut edge where it meets the paint.",
    "The family room and the sunroom dining room were refreshed alongside it, and the bath was redone in black fixtures and pebble tile; those get their own frames, with the range and its badge for the kitchen's one bit of polish.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen down its length to the blue pantry wall"),
    image("main", "02-pantry-wall.jpg", "Blue cabinetry with a walnut counter"),
    image("main", "03-walnut-edge.jpg", "The walnut counter edge against blue paint"),
    image("main", "04-kitchen-island.jpg", "The island and stools"),
    image("main", "05-range.jpg", "The range and wall ovens"),
    image("main", "06-family-room.jpg", "The family room around its fireplace"),
    image("main", "07-sunroom-dining.jpg", "The dining table in the sunroom"),
    image("main", "08-bath.jpg", "The renovated bath"),
    image("main", "09-tile.jpg", "Pebble and hexagon tile in the shower"),
    image("main", "10-faucet.jpg", "A black faucet on a white basin"),
  ],
};
