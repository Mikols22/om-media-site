import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/412-rockwood-path-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/412-rockwood-path-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/412-rockwood-path-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "412-rockwood-path-new-hope",
  title: "412 Rockwood Path, New Hope",
  description:
    "A big house on a landscaped lot in New Hope — arched front doors, a panelled study, a cherry kitchen, and a lower level with a theatre.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-04",
      source: { system: "hdphotohub", siteId: 2256413 },
    },
  ],

  address: "412 Rockwood Path, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Moeser",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house with every room taken seriously: a foyer behind arched doors, a cherry-panelled study, a great room with a stone fireplace, a big cherry kitchen, and a lower level with a home theatre and a games area.",
  ],

  images: [
    image("main", "01-front.jpg", "The house at the end of its drive"),
    image("main", "02-foyer.jpg", "The foyer and arched doors"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-study.jpg", "The panelled study"),
    image("main", "06-great-room.jpg", "The great room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-theater.jpg", "The home theater"),
    image("main", "10-lower-level.jpg", "The lower-level family room"),
  ],
};
