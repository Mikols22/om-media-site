import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1812-jazz-dr-phoenixville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1812-jazz-dr-phoenixville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1812-jazz-dr-phoenixville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1812-jazz-dr-phoenixville",
  title: "1812 Jazz Dr, Phoenixville",
  description:
    "An end-unit townhouse in Phoenixville with arched windows, a billiards room, a cherry kitchen and a deck over the green.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-26",
      source: { system: "hdphotohub", siteId: 247679 },
    },
  ],

  address: "1812 Jazz Dr, Phoenixville, PA",
  locality: "Phoenixville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big end-unit townhouse on a corner: a light-filled main level with arched windows, a family room and billiards area, a cherry kitchen opening onto a deck, and a primary suite with a soaking tub.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse on its corner"),
    image("main", "02-great-room.jpg", "The arched windows and billiards room"),
    image("main", "03-family-room.jpg", "The family room"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-deck.jpg", "The deck"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
  ],
};
