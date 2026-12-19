import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/156-s-main-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/156-s-main-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/156-s-main-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "156-s-main-st-new-hope",
  title: "156 S Main St, New Hope",
  description:
    "A house on the Delaware in New Hope — a sunroom and decks right over the river, plus a separate cottage on the lot.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-06-28",
      source: { system: "hdphotohub", siteId: 1027339 },
    },
  ],

  address: "156 S Main St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The river is the reason: the house sits on the bank of the Delaware with decks and a sunroom looking straight across the water. The aerials show the town and the bridge upstream; the lot also holds a small separate cottage at the street.",
  ],

  images: [
    image("main", "01-river.jpg", "The house across the Delaware"),
    image("main", "02-river-view.jpg", "The river and the bridge from above"),
    image("main", "03-aerial.jpg", "The house on the riverbank from the air"),
    image("main", "04-living-room.jpg", "The open living area"),
    image("main", "05-family-room.jpg", "The family room and fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-dining.jpg", "The dining room facing the river"),
    image("main", "08-sunroom.jpg", "The sunroom over the water"),
    image("main", "09-deck.jpg", "The deck over the river"),
    image("main", "10-rear.jpg", "The house from the riverbank"),
  ],
};
