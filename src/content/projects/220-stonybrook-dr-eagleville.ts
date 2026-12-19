import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/220-stonybrook-dr-eagleville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/220-stonybrook-dr-eagleville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/220-stonybrook-dr-eagleville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "220-stonybrook-dr-eagleville",
  title: "220 Stonybrook Dr, Eagleville",
  description:
    "A renovated condo in Eagleville with new floors and kitchen, a fireplace and a balcony over the trees, plus a community pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-09-04",
      source: { system: "hdphotohub", siteId: 1698920 },
    },
  ],

  address: "220 Stonybrook Dr, Eagleville, PA",
  locality: "Eagleville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katy Keyes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A fully refreshed condo photographed empty: new oak floors, a white kitchen, a fireplace in the living room, a balcony into the trees, and the community pool nearby.",
  ],

  images: [
    image("main", "01-exterior.jpg", "The condo building among the trees"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-stair.jpg", "The open stair"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-bedroom.jpg", "A bedroom"),
    image("main", "06-bath.jpg", "The bath"),
    image("main", "07-balcony.jpg", "The balcony"),
    image("main", "08-pool.jpg", "The community pool"),
  ],
};
