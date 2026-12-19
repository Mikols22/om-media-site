import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-house-stone-harbor-dl-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-house-stone-harbor-dl-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-house-stone-harbor-dl-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-house-stone-harbor-dl-miner",
  title: "A New House — Stone Harbor (D.L. Miner)",
  description:
    "A new house by D.L. Miner Construction in Stone Harbor — white board and batten outside, exposed trusses over the great room inside.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-09-29",
      source: { system: "hdphotohub", siteId: 746519 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "The house is a crisp white farmhouse from the street, and the builder's best work is upstairs: an open great room under exposed timber trusses, with the kitchen, dining and living spaces sharing one vaulted ceiling.",
    "The set keeps to that room and the bedrooms off it, plus the details that a builder is proud of — the stair, the hardware, a tiled range wall — with a covered deck at the back looking over the rooftops to the water.",
  ],

  images: [
    image("main", "01-front.jpg", "The house at dusk from the street"),
    image("main", "02-great-room.jpg", "The great room under exposed trusses"),
    image("main", "03-kitchen-and-living.jpg", "The kitchen and living room together"),
    image("main", "04-trusses.jpg", "The timber trusses over the kitchen"),
    image("main", "05-deck.jpg", "The covered deck over the town"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-bath.jpg", "The primary bath"),
    image("main", "08-range-wall.jpg", "The range against patterned tile"),
    image("main", "09-bunk-room.jpg", "A bedroom with twin beds in navy stripes"),
    image("main", "10-den.jpg", "A den with a sectional sofa"),
  ],
};
