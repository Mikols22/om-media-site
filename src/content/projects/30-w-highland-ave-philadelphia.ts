import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-w-highland-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-w-highland-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-w-highland-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-w-highland-ave-philadelphia",
  title: "30 W Highland Ave, Philadelphia",
  description:
    "A new modern townhouse in Chestnut Hill — oak and black kitchen, walls of glass, a floating stair and a roof deck.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-11-03",
      source: { system: "hdphotohub", siteId: 1184316 },
    },
  ],

  address: "30 W Highland Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A new row of townhouses in brick, stone and black siding, with this one finished in oak and black inside: a kitchen in rift oak with a black stone backsplash, a living room around a fireplace, and a roof deck over the treetops.",
  ],

  images: [
    image("main", "01-front.jpg", "The modern townhouse"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-dining.jpg", "The dining area by the windows"),
    image("main", "04-kitchen.jpg", "The kitchen in oak and black"),
    image("main", "05-open-plan.jpg", "The open main floor"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-stair.jpg", "The stair from above"),
    image("main", "09-roof-deck.jpg", "The roof deck"),
    image("main", "10-aerial.jpg", "The row from the air"),
  ],
};
