import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8909-crefeld-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8909-crefeld-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8909-crefeld-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8909-crefeld-st-philadelphia",
  title: "8909 Crefeld St, Philadelphia",
  description:
    "A Tudor-style stone house in Chestnut Hill with a carriage arch, terraced gardens and a long pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-06",
      source: { system: "hdphotohub", siteId: 2281294 },
    },
  ],

  address: "8909 Crefeld St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A shoot of the grounds of a stone house in Chestnut Hill: the carriage arch and motor court, terraces that step down to a long pool, and planting that frames every view. The stonework and the arched doors are given close frames.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its garden"),
    image("main", "02-carriage-arch.jpg", "The stone carriage arch"),
    image("main", "03-rear.jpg", "The back of the house and lawn"),
    image("main", "04-door.jpg", "The arched front door"),
    image("main", "05-courtyard.jpg", "The motor court and garages"),
    image("main", "06-terrace.jpg", "The terrace"),
    image("main", "07-pool.jpg", "The pool"),
    image("main", "08-pool-terrace.jpg", "The pool terrace"),
    image("main", "09-dining-terrace.jpg", "The dining terrace"),
    image("main", "10-aerial.jpg", "The pool and gardens from above"),
  ],
};
