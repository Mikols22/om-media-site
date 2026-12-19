import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/950-stoke-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/950-stoke-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/950-stoke-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "950-stoke-rd-villanova",
  title: "950 Stoke Rd, Villanova",
  description:
    "A log house on a park-like estate in Villanova — a stone fireplace, a covered porch, a stone terrace and acres of lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-05",
      source: { system: "hdphotohub", siteId: 2281366 },
    },
  ],

  address: "950 Stoke Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A surprising house for the Main Line: a log lodge set in rolling, park-like grounds. Inside, it is warm wood, a big stone fireplace, red doors and collections everywhere; outside, a deep porch and a stone terrace look over the lawns, which the aerials show in full.",
  ],

  images: [
    image("main", "01-cabin.jpg", "The log house across its lawn"),
    image("main", "02-great-room.jpg", "The great room and stone fireplace"),
    image("main", "03-living-room.jpg", "The living room and its red door"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-study.jpg", "The study"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-porch.jpg", "The covered porch"),
    image("main", "08-terrace.jpg", "The stone terrace"),
    image("main", "09-aerial.jpg", "The house on its lawn from the air"),
    image("main", "10-overhead.jpg", "The estate from directly above"),
  ],
};
