import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3116-burnt-house-hill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3116-burnt-house-hill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3116-burnt-house-hill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3116-burnt-house-hill-rd-doylestown",
  title: "3116 Burnt House Hill Rd, Doylestown",
  description:
    "A restored farmhouse in Doylestown with a red barn, a pool garden and a garage roof terrace — a white kitchen, a beamed stone dining room and a marble primary bath.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-10-21",
      source: { system: "hdphotohub", siteId: 391376 },
    },
  ],

  address: "3116 Burnt House Hill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic house reworked with real care: a white kitchen with a big range, a timber-and-stone dining room, a study lined in grey panelling, and a marble bath. Outside, a red barn, a pool garden and a planted terrace on the garage roof.",
  ],

  images: [
    image("main", "01-pool-sunset.jpg", "The pool garden at sunset"),
    image("main", "02-aerial.jpg", "The house, barn and terrace from the air"),
    image("main", "03-front.jpg", "The house from the garden"),
    image("main", "04-garage.jpg", "The garage with its roof terrace"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-dining.jpg", "The beamed dining room"),
    image("main", "08-study.jpg", "The study"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-primary-bedroom.jpg", "The primary bedroom and stone fireplace"),
  ],
};
