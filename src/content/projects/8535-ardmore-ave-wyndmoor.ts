import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8535-ardmore-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8535-ardmore-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8535-ardmore-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8535-ardmore-ave-wyndmoor",
  title: "8535 Ardmore Ave, Wyndmoor",
  description:
    "A stone house in Wyndmoor on a wooded hillside — a farmhouse kitchen, a sunny dining room, a bath with a freestanding tub and terraced gardens.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-18",
      source: { system: "hdphotohub", siteId: 344376 },
    },
  ],

  address: "8535 Ardmore Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An old stone house with clapboard wings, set into a garden that drops away down the hillside. A farmhouse kitchen, a dining room with walls of windows, a classic living room with a fireplace, and a flagstone terrace under big trees.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house on its hillside"),
    image("main", "02-garden-front.jpg", "The garden front"),
    image("main", "03-stone.jpg", "The stone house and its shutters"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-family-room.jpg", "The family room"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-living-room.jpg", "The living room and fireplace"),
    image("main", "08-bath.jpg", "The primary bath"),
    image("main", "09-terrace.jpg", "The terrace"),
    image("main", "10-courtyard.jpg", "The courtyard and garage"),
  ],
};
