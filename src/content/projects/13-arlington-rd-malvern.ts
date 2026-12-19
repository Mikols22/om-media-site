import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/13-arlington-rd-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/13-arlington-rd-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/13-arlington-rd-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "13-arlington-rd-malvern",
  title: "13 Arlington Rd, Malvern",
  description:
    "A Victorian in Malvern with a wraparound porch, a carved oak stair, original fireplaces and tile, and a sunporch.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-16",
      source: { system: "hdphotohub", siteId: 348986 },
    },
  ],

  address: "13 Arlington Rd, Malvern, PA",
  locality: "Malvern, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Sky Kiziltug",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An old house with its bones intact: a deep wraparound porch, a carved oak stair, heavy panelled doors, marble and tiled fireplaces and a white-boarded sunporch, set in a garden with an old outbuilding.",
  ],

  images: [
    image("main", "01-front.jpg", "The Victorian among its gardens"),
    image("main", "02-porch.jpg", "The wraparound porch"),
    image("main", "03-aerial.jpg", "The house in the trees from above"),
    image("main", "04-stair.jpg", "The carved stair"),
    image("main", "05-parlour.jpg", "The parlour"),
    image("main", "06-fireplace.jpg", "The black marble fireplace"),
    image("main", "07-tile.jpg", "The original fireplace tile"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-sunporch.jpg", "The sunporch"),
    image("main", "10-outbuilding.jpg", "The garden outbuilding"),
  ],
};
