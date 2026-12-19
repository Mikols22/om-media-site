import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6900-wissahickon-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6900-wissahickon-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6900-wissahickon-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6900-wissahickon-ave-philadelphia",
  title: "6900 Wissahickon Ave, Philadelphia",
  description:
    "A stone manor in Chestnut Hill with a columned portico, a sunroom, a bar in green panelling and a blue-island kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-03-18",
      source: { system: "hdphotohub", siteId: 2055992 },
    },
  ],

  address: "6900 Wissahickon Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A grand old house given a fresh, colourful renovation: a sunroom in gingham and blue, a bar panelled in bright green, a kitchen with a navy island under blue pendants, and a marble primary bath. Shot in early spring with the light coming in clean.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its portico"),
    image("main", "02-entrance.jpg", "The front door under the portico"),
    image("main", "03-stair.jpg", "The stair"),
    image("main", "04-sunroom.jpg", "The sunroom"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-living-room.jpg", "The living room and fireplace"),
    image("main", "07-bar.jpg", "The bar in green panelling"),
    image("main", "08-kitchen.jpg", "The kitchen and blue island"),
    image("main", "09-landing.jpg", "The upstairs landing"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
  ],
};
