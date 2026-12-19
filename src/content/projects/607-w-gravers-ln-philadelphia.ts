import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/607-w-gravers-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/607-w-gravers-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/607-w-gravers-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "607-w-gravers-ln-philadelphia",
  title: "607 W Gravers Ln, Philadelphia",
  description:
    "A new modern house in Chestnut Hill — black board and batten with stone, a marble-island kitchen, a floating oak stair — shot during the build and finished.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1773969 },
    },
  ],

  address: "607 W Gravers Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This set follows the house from late in construction to finished. The finished frames show black board and batten against fieldstone in the woods, a marble-island kitchen, a floating stair in oak and steel, and a great room with a stone fireplace; a few frames from the build are kept to show how it was made.",
  ],

  images: [
    image("main", "01-front.jpg", "The black and stone house in the trees"),
    image("main", "02-rear.jpg", "The back of the house and terrace"),
    image("main", "03-aerial.jpg", "The house from directly above"),
    image("main", "04-breezeway.jpg", "The breezeway"),
    image("main", "05-kitchen.jpg", "The kitchen and marble island"),
    image("main", "06-stair.jpg", "The floating stair"),
    image("main", "07-great-room.jpg", "The great room and stone fireplace"),
    image("main", "08-living-room.jpg", "A room with a wall of glass"),
    image("main", "09-construction.jpg", "The house during construction"),
    image("main", "10-detail.jpg", "Polished nickel fittings"),
  ],
};
