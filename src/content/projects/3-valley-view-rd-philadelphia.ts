import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-valley-view-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-valley-view-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-valley-view-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-valley-view-rd-philadelphia",
  title: "3 Valley View Rd, Philadelphia",
  description:
    "A stone and stucco house in Chestnut Hill — a coffered kitchen, a panelled study, a stone fireplace, a wine cellar and a terrace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-03-10",
      source: { system: "hdphotohub", siteId: 2009222 },
    },
  ],

  address: "3 Valley View Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newer house built with old materials — stone, stucco and an arched oak door — on a private, gated drive. Inside, a white kitchen under a coffered ceiling, a mahogany-panelled study, a family room with a stone fireplace and a lower level with a wine cellar.",
  ],

  images: [
    image("main", "01-drive.jpg", "The house at the end of its drive"),
    image("main", "02-door.jpg", "The arched oak front door"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-living-room.jpg", "The living room and piano"),
    image("main", "05-study.jpg", "The panelled study"),
    image("main", "06-kitchen.jpg", "The kitchen under a coffered ceiling"),
    image("main", "07-family-room.jpg", "The family room and stone fireplace"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-wine-cellar.jpg", "The wine cellar"),
    image("main", "10-terrace.jpg", "The terrace"),
  ],
};
