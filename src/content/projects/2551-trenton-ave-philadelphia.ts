import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2551-trenton-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2551-trenton-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2551-trenton-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2551-trenton-ave-philadelphia",
  title: "2551 Trenton Ave, Philadelphia",
  description:
    "A loft condominium in a converted Fishtown mill — timber posts, exposed brick, a steel stair to a sleeping loft and a balcony.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-15",
      source: { system: "hdphotohub", siteId: 315254 },
    },
  ],

  address: "2551 Trenton Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A real industrial conversion: brick walls, timber posts and big factory windows around an open plan, with a steel stair up to a loft bedroom. Shot with drone views of the neighbourhood and the skyline beyond.",
  ],

  images: [
    image("main", "01-building.jpg", "The converted mill building"),
    image("main", "02-aerial.jpg", "Fishtown and the skyline from the air"),
    image("main", "03-open-plan.jpg", "The open plan"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-living-room.jpg", "The living room and timber post"),
    image("main", "06-balcony.jpg", "The balcony"),
    image("main", "07-loft.jpg", "The loft bedroom"),
    image("main", "08-stair.jpg", "The steel stair"),
    image("main", "09-living-stair.jpg", "The living room and stair"),
    image("main", "10-street.jpg", "The building on Trenton Avenue"),
  ],
};
