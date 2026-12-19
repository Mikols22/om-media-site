import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3533-state-rte-2012-union-dale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3533-state-rte-2012-union-dale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3533-state-rte-2012-union-dale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3533-state-rte-2012-union-dale",
  title: "3533 State Rte 2012, Union Dale",
  description:
    "A large stone and shingle house in the Endless Mountains at Union Dale — an indoor pool, a library, and land among the hills.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-29",
      source: { system: "hdphotohub", siteId: 2568482 },
    },
  ],

  address: "3533 State Rte 2012, Union Dale, PA",
  locality: "Union Dale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Far from the city and built for groups: an indoor pool, a big upstairs great room, bunk rooms, a library and a patio with a fire pit. The aerials, some taken at dusk with the house lit, show it in the folds of the hills with fenced paddocks around it.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house lit at dusk"),
    image("main", "02-gate.jpg", "The stone gate posts"),
    image("main", "03-indoor-pool.jpg", "The indoor pool"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-library.jpg", "The library"),
    image("main", "07-great-room.jpg", "The upstairs great room"),
    image("main", "08-patio.jpg", "The patio and fire pit"),
    image("main", "09-aerial.jpg", "The estate in the hills from the air"),
    image("main", "10-aerial-dusk.jpg", "The house lit among the trees at dusk"),
  ],
};
