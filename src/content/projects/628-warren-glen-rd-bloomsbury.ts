import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/628-warren-glen-rd-bloomsbury";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/628-warren-glen-rd-bloomsbury/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/628-warren-glen-rd-bloomsbury.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "628-warren-glen-rd-bloomsbury",
  title: "628 Warren Glen Rd, Bloomsbury",
  description:
    "An equestrian farm in Bloomsbury — a farmhouse with a wraparound porch, stables, an indoor riding arena and a timber bank barn, all in the hills.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-11-07",
      source: { system: "hdphotohub", siteId: 785949 },
    },
  ],

  address: "628 Warren Glen Rd, Bloomsbury, NJ",
  locality: "Bloomsbury, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A horse property, so the land and the buildings come first: fields running up into the hills, a white stable block, an indoor arena under steel trusses, and a timber bank barn with a loft. The house has a wraparound porch looking over all of it.",
  ],

  images: [
    image("main", "01-front.jpg", "The farmhouse and its wraparound porch"),
    image("main", "02-porch.jpg", "The porch over the valley"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-aerial.jpg", "The farm and its fields from the air"),
    image("main", "07-stables.jpg", "The stable buildings"),
    image("main", "08-riding-arena.jpg", "The indoor riding arena"),
    image("main", "09-barn-aisle.jpg", "The barn aisle"),
    image("main", "10-bank-barn.jpg", "The timber bank barn"),
  ],
};
