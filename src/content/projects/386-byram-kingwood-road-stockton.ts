import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/386-byram-kingwood-road-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/386-byram-kingwood-road-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/386-byram-kingwood-road-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "386-byram-kingwood-road-stockton",
  title: "386 Byram Kingwood Road, Stockton",
  description:
    "A historic farmhouse in Stockton on acreage — stone and clapboard, a pool, stables and paddocks, photographed in full autumn colour.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-10-22",
      source: { system: "hdphotohub", siteId: 166471 },
    },
  ],

  address: "386 Byram Kingwood Road, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A long stone-and-clapboard farmhouse reached by a tree-lined lane, shot at the peak of autumn. Outside: a pool, stone terraces, paddocks and a stable with timber stalls. Inside: fireplaces, a white kitchen under a beadboard ceiling, and rooms full of antiques.",
  ],

  images: [
    image("main", "01-front.jpg", "The farmhouse"),
    image("main", "02-lane.jpg", "The tree-lined lane"),
    image("main", "03-aerial.jpg", "The farm in autumn from the air"),
    image("main", "04-pool.jpg", "The pool and terraces"),
    image("main", "05-paddocks.jpg", "The fields and fences"),
    image("main", "06-stable.jpg", "The stable aisle"),
    image("main", "07-stair.jpg", "The hall and stair"),
    image("main", "08-living-room.jpg", "The living room and fireplace"),
    image("main", "09-kitchen.jpg", "The kitchen"),
    image("main", "10-dining.jpg", "The dining room"),
  ],
};
