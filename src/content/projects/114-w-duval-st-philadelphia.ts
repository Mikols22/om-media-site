import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/114-w-duval-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/114-w-duval-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/114-w-duval-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "114-w-duval-st-philadelphia",
  title: "114 W Duval St, Philadelphia",
  description:
    "A porch-front twin in Germantown with a garden out front, a kitchen under a wood ceiling and a walled deck garden behind.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-06-27",
      source: { system: "hdphotohub", siteId: 632741 },
    },
  ],

  address: "114 W Duval St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathy Dirksen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A charming old twin with a deep front porch and flower garden, warm wood floors, a kitchen with open shelves under a knotty-pine ceiling, and a private deck garden out back.",
  ],

  images: [
    image("main", "01-front.jpg", "The porch and garden"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen and its wood ceiling"),
    image("main", "06-shelves.jpg", "The open shelves"),
    image("main", "07-stair.jpg", "The stair"),
    image("main", "08-bedroom.jpg", "A bedroom"),
    image("main", "09-deck.jpg", "The back deck"),
    image("main", "10-garden.jpg", "The walled garden"),
  ],
};
