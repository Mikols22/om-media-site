import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1352-south-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1352-south-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1352-south-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1352-south-st-philadelphia",
  title: "1352 South St, Philadelphia",
  description:
    "A two-level loft on South Street — a double-height wall of glass, a floating stair against exposed brick and a terrace with skyline views.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 249749 },
    },
  ],

  address: "1352 South St, Philadelphia, PA",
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
    "A loft in a modern South Street building: double-height glass, a steel stair climbing past a wall of exposed brick, a granite kitchen, and a long private terrace looking across to the Center City towers.",
  ],

  images: [
    image("main", "01-building.jpg", "The 1352 Lofts building"),
    image("main", "02-loft.jpg", "The double-height living room"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-stair.jpg", "The stair and brick wall"),
    image("main", "05-bath.jpg", "The bath"),
    image("main", "06-mezzanine.jpg", "The mezzanine"),
    image("main", "07-terrace.jpg", "The terrace and skyline"),
    image("main", "08-terrace-glass.jpg", "The terrace along the glass"),
    image("main", "09-lobby.jpg", "The lobby"),
  ],
};
