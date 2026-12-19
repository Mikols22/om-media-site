import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/501-state-rd-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/501-state-rd-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/501-state-rd-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "501-state-rd-princeton",
  title: "501 State Rd, Princeton",
  description:
    "A dark-shingled mid-century house in the woods in Princeton — a timber ceiling, a wall of glass and a stone patio among the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-29",
      source: { system: "hdphotohub", siteId: 2586211 },
    },
  ],

  address: "501 State Rd, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Mid-century houses like this are about the connection to the landscape, so the set leans on the living room's timber ceiling and its wall of glass onto the woods, and the patio among the trees. Shot in autumn with the leaves turning, which is when the setting is at its best.",
  ],

  images: [
    image("main", "01-house.jpg", "The house in the autumn woods"),
    image("main", "02-approach.jpg", "The approach through the trees"),
    image("main", "03-living-room.jpg", "The living room under its timber ceiling"),
    image("main", "04-glass-wall.jpg", "Sliding glass onto the woods"),
    image("main", "05-fireplace.jpg", "A brick fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-patio.jpg", "The stone patio"),
    image("main", "08-rear.jpg", "The back of the house in the woods"),
  ],
};
