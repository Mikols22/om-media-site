import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-e-court-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-e-court-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-e-court-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-e-court-st-doylestown",
  title: "20 E Court St, Doylestown",
  description:
    "A condo in a restored brownstone in Doylestown borough — an open kitchen with an island, a den and a marble primary bath.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-09-12",
      source: { system: "hdphotohub", siteId: 1716398 },
    },
  ],

  address: "20 E Court St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Michael Cosdon",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic brownstone converted into homes, with this one finished in grey and white: an open kitchen with a marble-topped island, a living room, a den, and a marble primary bath. Walkable to everything in town.",
  ],

  images: [
    image("main", "01-front.jpg", "The brownstone on Court Street"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-dining.jpg", "The dining area"),
    image("main", "04-kitchen.jpg", "The kitchen and its island"),
    image("main", "05-den.jpg", "The den"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-entrance.jpg", "The entrance hall"),
  ],
};
