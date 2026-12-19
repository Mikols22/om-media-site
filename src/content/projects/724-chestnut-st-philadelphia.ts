import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/724-chestnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/724-chestnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/724-chestnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "724-chestnut-st-philadelphia",
  title: "724 Chestnut St, Philadelphia",
  description:
    "A new penthouse on Chestnut Street in Old City — a private terrace, a dark and white kitchen, a walnut dressing room and a marble bath.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-07-01",
      source: { system: "hdphotohub", siteId: 1027729 },
    },
  ],

  address: "724 Chestnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newly built penthouse photographed before move-in: glass walls onto a big private terrace, a kitchen in black and white stone with built-in appliances, a walnut dressing room and a stone primary bath with a freestanding tub.",
  ],

  images: [
    image("main", "01-building.jpg", "The building on Chestnut Street"),
    image("main", "02-hall.jpg", "The entrance hall"),
    image("main", "03-living-room.jpg", "The living room and its glass wall"),
    image("main", "04-terrace.jpg", "The private terrace"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-coffee.jpg", "The built-in coffee machine"),
    image("main", "07-closet.jpg", "The walk-in closet"),
    image("main", "08-bath.jpg", "The primary bath"),
    image("main", "09-shower.jpg", "The guest shower in dark tile"),
  ],
};
