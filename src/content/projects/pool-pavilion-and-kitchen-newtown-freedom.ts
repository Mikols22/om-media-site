import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pool-pavilion-and-kitchen-newtown-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pool-pavilion-and-kitchen-newtown-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pool-pavilion-and-kitchen-newtown-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pool-pavilion-and-kitchen-newtown-freedom",
  title: "Pool, Pavilion & Kitchen — Newtown",
  description:
    "A Freedom General Contractors project in Newtown — a covered outdoor room, a pool and spa with stone waterfalls, and a white kitchen inside.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-06-12",
      source: { system: "hdphotohub", siteId: 1550244 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Interior photography", "Detail photography"],

  credits: [
    {
      name: "Steve Turbyfill",
      role: "General Contractor",
      company: "Freedom General Contractors",
    },
  ],

  intro: [
    "The back of this property was rebuilt as a resort: a timber-ceilinged pavilion with a fireplace and an outdoor kitchen, a freeform pool with a raised spa and boulder waterfalls, and a stone chimney tying it all back to the house. From the air the plan is obvious; on the ground it is about the materials, so the set does both.",
    "Inside, the same contractor redid the kitchen in white with brushed nickel and brass, and the close frames — the hood studded with rivets, the mesh cabinet fronts, a laundry in navy — are what show the finish carpentry.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house, pool and pavilion from the air"),
    image("main", "02-pool-aerial.jpg", "The pool and spa from directly above"),
    image("main", "03-pavilion.jpg", "Inside the pavilion under a timber ceiling"),
    image("main", "04-outdoor-kitchen.jpg", "The pavilion's outdoor kitchen and bar"),
    image("main", "05-pool.jpg", "The pool, spa and boulder edge"),
    image("main", "06-waterfall.jpg", "A stone waterfall into the spa"),
    image("main", "07-fireplace.jpg", "The stone fireplace beside the spa"),
    image("main", "08-kitchen.jpg", "The kitchen island under glass pendants"),
    image("main", "09-hood.jpg", "A riveted range hood"),
    image("main", "10-cabinet-detail.jpg", "Mesh cabinet fronts and brass pulls"),
    image("main", "11-laundry.jpg", "A laundry room in navy cabinetry"),
  ],
};
