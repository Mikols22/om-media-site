import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5694-s-deer-run-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5694-s-deer-run-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5694-s-deer-run-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5694-s-deer-run-rd-doylestown",
  title: "5694 S Deer Run Rd, Doylestown",
  description:
    "A house in Doylestown with a timber-ceilinged sunroom, a pool, and a garden with a fish pond and paths through the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-03-28",
      source: { system: "hdphotohub", siteId: 2080091 },
    },
  ],

  address: "5694 S Deer Run Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The owners are gardeners, and the property shows it: a pool deck surrounded by planting, a fish pond, arbours and paths through the woods. Inside, a sunroom under a timber ceiling looks over it all, and the rooms are full of colour and collections.",
  ],

  images: [
    image("main", "01-foyer.jpg", "The foyer and stair"),
    image("main", "02-living-room.jpg", "The living room and grand piano"),
    image("main", "03-breakfast.jpg", "The breakfast room in green"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-family-room.jpg", "The family room and brick fireplace"),
    image("main", "06-sunroom.jpg", "The sunroom under a timber ceiling"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-pool.jpg", "The pool"),
    image("main", "09-garden.jpg", "The garden and fish pond"),
    image("main", "10-house.jpg", "The house among its gardens"),
  ],
};
