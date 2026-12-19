import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/renovated-stone-house-abington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/renovated-stone-house-abington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/renovated-stone-house-abington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "renovated-stone-house-abington",
  title: "A Renovated Stone House — Abington",
  description:
    "A Gemmi Construction renovation with interiors by Bare Root Designs — a pale kitchen under a vaulted ceiling, and a bar and den finished almost black.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-11-13",
      source: { system: "hdphotohub", siteId: 2417772 },
    },
  ],

  locality: "Abington, PA",

  industries: ["commercial", "interior-design"],
  services: ["Interior photography", "Detail photography", "Styling photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "Two firms, one set. The builder needs the structure to read — the vault over the kitchen, the stone wall left exposed beside it, the beam carried across the family room — and the designer needs the choices to read: the lantern pendants, the brass pot filler against a slab of quartzite, the checkerboard floor in the mudroom.",
    "The hard part is the contrast. Most of the house is white and full of daylight; the bar and the den are panelled and painted nearly black. Exposed for one, the other falls apart, so the dark rooms were lit and shot on their own terms, and the bottles on the bar shelf are close enough to read the labels. The last frame is from a return visit once the house was dressed for Christmas.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen under two lantern pendants, a dark island in front"),
    image("main", "02-kitchen-and-dining.jpg", "Kitchen and dining table beside the stone fireplace wall"),
    image("main", "03-dining-room.jpg", "Dining table and upholstered chairs under the vaulted ceiling"),
    image("main", "04-family-room.jpg", "The family room under a timber beam"),
    image("main", "05-pot-filler.jpg", "A brass pot filler over the range against a quartzite slab"),
    image("main", "06-mudroom.jpg", "Mudroom and laundry on a black and white checkerboard floor"),
    image("main", "07-bar-room.jpg", "The bar room, dark cabinets under a deep blue ceiling"),
    image("main", "08-bar-shelf.jpg", "Bottles on a brass-railed bar shelf"),
    image("main", "09-bar-cabinet.jpg", "Bar cabinet with a mirrored back and a mushroom lamp"),
    image("main", "10-den.jpg", "The panelled den in near black, a green velvet sofa before the fireplace"),
    image("main", "11-christmas-kitchen.jpg", "The kitchen dressed for Christmas"),
  ],
};
