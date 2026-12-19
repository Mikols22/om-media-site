import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-solebury-mountain-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-solebury-mountain-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-solebury-mountain-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-solebury-mountain-rd-new-hope",
  title: "26 Solebury Mountain Rd, New Hope",
  description:
    "A contemporary house in the woods on Solebury Mountain — a two-storey living room, a kitchen with a fireplace, and decks in the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-06-30",
      source: { system: "hdphotohub", siteId: 1021890 },
    },
  ],

  address: "26 Solebury Mountain Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is set deep in woodland, and every room looks into the trees: a two-storey living room, a kitchen and dining room with a fireplace, a family room opening onto the deck.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in the woods"),
    image("main", "02-house.jpg", "The house among the trees"),
    image("main", "03-rear.jpg", "The back of the house"),
    image("main", "04-front-door.jpg", "The red front door"),
    image("main", "05-living-room.jpg", "The two-storey living room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-dining.jpg", "The dining area and fireplace"),
    image("main", "08-family-room.jpg", "The family room"),
    image("main", "09-bath.jpg", "The bath and its glass panel"),
    image("main", "10-deck.jpg", "The deck in the trees"),
  ],
};
