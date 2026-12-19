import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/french-chateau-nazareth-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/french-chateau-nazareth-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/french-chateau-nazareth-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "french-chateau-nazareth-zaveta",
  title: "A French Château — Nazareth",
  description:
    "A Zaveta Custom Homes estate in Nazareth — a stone château with turrets, a lagoon pool among boulders, and modern interiors in grey and black steel.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-11-19",
      source: { system: "hdphotohub", siteId: 425821 },
    },
  ],

  locality: "Nazareth, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Interior photography", "Construction progress photography"],

  credits: [
    {
      name: "Travis Hutchison",
      role: "Builder",
      company: "Zaveta Custom Homes",
    },
  ],

  intro: [
    "Few houses get built at this scale, so the set covers the whole arc: the stone shell rising on bare farmland, the lagoon pool being shaped among artificial boulders, and finally the finished estate from the air with its allées and formal gardens laid out in front.",
    "Inside, the style turns modern — a spiral stair in black steel that is photographed straight down its well, a marble fireplace wall, grey kitchens with steel shelving. Those are the frames that show the builder's finish carpentry rather than the size of the house.",
  ],

  images: [
    image("main", "01-estate-aerial.jpg", "The estate and its gardens from the air"),
    image("main", "02-approach.jpg", "The approach between the formal gardens"),
    image("main", "03-pool-aerial.jpg", "The house and the lagoon pool from above"),
    image("main", "04-lagoon-pool.jpg", "The lagoon pool among the boulders"),
    image("main", "05-turret.jpg", "A stone turret"),
    image("main", "06-spiral-stair.jpg", "The black steel spiral stair"),
    image("main", "07-stair-from-above.jpg", "Looking down the spiral stair"),
    image("main", "08-marble-fireplace.jpg", "A fireplace wall in grey marble"),
    image("main", "09-kitchen.jpg", "The kitchen and its island"),
    image("main", "10-dressing-room.jpg", "A dressing room in walnut"),
    image("main", "11-construction.jpg", "The house under construction"),
  ],
};
