import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4582-riverside-way-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4582-riverside-way-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4582-riverside-way-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4582-riverside-way-philadelphia",
  title: "4582 Riverside Way, Philadelphia",
  description:
    "A new townhouse on the Schuylkill in Philadelphia — industrial brick, walls of black-framed windows, and a roof terrace over the river.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-07",
      source: { system: "hdphotohub", siteId: 1455383 },
    },
  ],

  address: "4582 Riverside Way, Philadelphia, PA",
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
    "The setting makes this one: a row of new brick townhouses on the river trail, each with a roof terrace over the water. The aerials at dusk and by day place it; inside, black-framed windows fill the rooms with green and water.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The riverside townhouses at dusk"),
    image("main", "02-row.jpg", "The row along the river"),
    image("main", "03-river.jpg", "The river beside the homes"),
    image("main", "04-roof-deck.jpg", "A roof deck from above"),
    image("main", "05-terrace.jpg", "The roof terrace"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-bath.jpg", "The primary bath"),
    image("main", "08-living-room.jpg", "The living room with a wall of windows"),
    image("main", "09-view.jpg", "The view through the living room windows"),
    image("main", "10-river-view.jpg", "The river from the house"),
  ],
};
