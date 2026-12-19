import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/129-byram-ln-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/129-byram-ln-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/129-byram-ln-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "129-byram-ln-stockton",
  title: "129 Byram Ln, Stockton",
  description:
    "A riverside chalet above the Delaware at Stockton — knotty-pine rooms, a wood stove and a wraparound deck over the water in autumn colour.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-11-08",
      source: { system: "hdphotohub", siteId: 417412 },
    },
  ],

  address: "129 Byram Ln, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic river house, all knotty pine and picture windows, set on the bank of the Delaware. Shot in peak autumn colour, from the drone over the river bend to the screened porch and the wood stove inside.",
  ],

  images: [
    image("main", "01-front.jpg", "The chalet over the river"),
    image("main", "02-aerial.jpg", "The Delaware from the air"),
    image("main", "03-river.jpg", "The river bend"),
    image("main", "04-porch.jpg", "The screened porch"),
    image("main", "05-deck.jpg", "The deck over the water"),
    image("main", "06-great-room.jpg", "The great room and stove"),
    image("main", "07-living-dining.jpg", "The living and dining room"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-bedroom.jpg", "A bedroom"),
    image("main", "10-stove.jpg", "The wood stove"),
  ],
};
