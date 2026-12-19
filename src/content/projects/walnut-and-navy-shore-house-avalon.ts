import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/walnut-and-navy-shore-house-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/walnut-and-navy-shore-house-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/walnut-and-navy-shore-house-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "walnut-and-navy-shore-house-avalon",
  title: "Walnut & Navy — A Shore House in Avalon",
  description:
    "A new shore house in Avalon built by Winfield Developers with interiors by Outside Interiors — dark walnut, navy, brass and a lot of pattern.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-05-02",
      source: { system: "hdphotohub", siteId: 2261135 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography", "Architectural photography", "Detail photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
    {
      name: "Winfield Developers",
      role: "Builder",
    },
  ],

  intro: [
    "Most shore houses go pale; this one goes dark. Walnut built-ins line the dining room and the bar, the kitchen hood is clad in wood, and the living room's media wall is painted navy. The set is exposed to keep the depth in the wood without losing the bright windows behind it.",
    "The brass is the thread through the house — a sunburst ceiling light, the bar fittings, campaign pulls on the vanity — and the designer's pattern work, from the striped rugs to the leaf-print powder room, gets close frames of its own.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the street, brick chimney and arched front door"),
    image("main", "02-living-room.jpg", "Living room in front of a navy media wall"),
    image("main", "03-dining.jpg", "Dining room against walnut built-ins"),
    image("main", "04-bar.jpg", "Glasses and bottles on the bar against veined marble"),
    image("main", "05-kitchen.jpg", "Kitchen with a walnut hood and navy island"),
    image("main", "06-kitchen-island.jpg", "The island and stools under glass pendants"),
    image("main", "07-sunburst-light.jpg", "A brass sunburst ceiling light"),
    image("main", "08-vanity.jpg", "A sculpted sink over a walnut vanity with brass pulls"),
    image("main", "09-bedroom.jpg", "A bedroom in navy stripes under a sailing painting"),
    image("main", "10-guest-bedroom.jpg", "A guest bedroom in pale blue"),
    image("main", "11-powder-room.jpg", "A powder room in navy leaf paper"),
  ],
};
