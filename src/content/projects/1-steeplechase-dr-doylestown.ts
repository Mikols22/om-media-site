import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-steeplechase-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-steeplechase-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-steeplechase-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-steeplechase-dr-doylestown",
  title: "1 Steeplechase Dr, Doylestown",
  description:
    "A renovated brick colonial in Doylestown — a white kitchen with a navy island, a stone fireplace, and a new primary bath.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-23",
      source: { system: "hdphotohub", siteId: 2770828 },
    },
  ],

  address: "1 Steeplechase Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff McGeary",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic Bucks County colonial that has been brought up to date inside: a white kitchen with a navy island, wide oak floors, a panelled office wall in blue, and a primary bath with a freestanding tub. Shot in winter with the house bright against the snow.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick colonial in the snow"),
    image("main", "02-entrance.jpg", "The front door"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-office.jpg", "A home office with a blue panelled wall"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-kitchen.jpg", "The kitchen and island"),
    image("main", "07-family-room.jpg", "The family room and its stone fireplace"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-rear.jpg", "The back of the house"),
  ],
};
