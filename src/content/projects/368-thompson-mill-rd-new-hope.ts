import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/368-thompson-mill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/368-thompson-mill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/368-thompson-mill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "368-thompson-mill-rd-new-hope",
  title: "368 Thompson Mill Rd, New Hope",
  description:
    "A stone farmhouse in New Hope with a barn, outbuildings, and some of the best perennial gardens in Bucks County.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-05-23",
      source: { system: "hdphotohub", siteId: 985337 },
    },
  ],

  address: "368 Thompson Mill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An exterior-only shoot, and rightly so: the gardens are the story. Stone paths, deep perennial borders, a courtyard garden and a barn, all photographed in late May when everything was in bloom, then from the air to show how it fits together.",
  ],

  images: [
    image("main", "01-gate.jpg", "The stone gate posts"),
    image("main", "02-front.jpg", "The stone farmhouse and its outbuildings"),
    image("main", "03-gardens.jpg", "The perennial gardens"),
    image("main", "04-garden-path.jpg", "The garden path"),
    image("main", "05-barn.jpg", "The barn"),
    image("main", "06-house.jpg", "The house and its planting"),
    image("main", "07-door.jpg", "The front door in its stone wall"),
    image("main", "08-aerial.jpg", "The house and gardens from the air"),
    image("main", "09-overhead.jpg", "The courtyard garden from above"),
    image("main", "10-estate.jpg", "The property from the air"),
  ],
};
