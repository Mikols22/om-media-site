import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/103-cedar-glen-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/103-cedar-glen-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/103-cedar-glen-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "103-cedar-glen-dr-new-hope",
  title: "103 Cedar Glen Dr, New Hope",
  description:
    "A stone colonial on a wooded lot in New Hope — a curving stair, a panelled family room with a stone fireplace, and a deck in the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-21",
      source: { system: "hdphotohub", siteId: 2396971 },
    },
  ],

  address: "103 Cedar Glen Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A traditional house set deep in mature trees. Inside, a curving stair, a formal dining room for a crowd, and a wood-panelled family room around a stone fireplace carry the character.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone colonial among its trees"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-stair.jpg", "The curving stair"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-living-room.jpg", "The living room and grand piano"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The panelled family room and stone fireplace"),
    image("main", "08-deck.jpg", "The deck in the trees"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-rear.jpg", "The house from the garden"),
  ],
};
