import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1111-susquehanna-rd-rydal";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1111-susquehanna-rd-rydal/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1111-susquehanna-rd-rydal.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1111-susquehanna-rd-rydal",
  title: "1111 Susquehanna Rd, Rydal",
  description:
    "A whitewashed stone farmhouse in Rydal with a walk-in kitchen hearth, a sunroom, and a pool in the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-05",
      source: { system: "hdphotohub", siteId: 2494542 },
    },
  ],

  address: "1111 Susquehanna Rd, Rydal, PA",
  locality: "Rydal, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An old farmhouse that has kept its bones — a stone hearth in the kitchen big enough to stand in, whitewashed stone, wide floorboards — and added a bright white kitchen, a sunroom and a pool. The set balances the two.",
  ],

  images: [
    image("main", "01-drive.jpg", "The house from the drive"),
    image("main", "02-courtyard.jpg", "The brick courtyard"),
    image("main", "03-kitchen.jpg", "The kitchen and its stone fireplace"),
    image("main", "04-dining.jpg", "The breakfast room"),
    image("main", "05-fireplace.jpg", "The kitchen's stone hearth"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-dining-room.jpg", "The dining room"),
    image("main", "08-sunroom.jpg", "The sunroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
