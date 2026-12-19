import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/barn-house-newtown-joel-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/barn-house-newtown-joel-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/barn-house-newtown-joel-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "barn-house-newtown-joel-petty",
  title: "A Barn House — Newtown",
  description:
    "A converted barn in Newtown by Joel Petty Architect — red siding and stone outside, old timber frame and a spiral stair within.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-04-28",
      source: { system: "hdphotohub", siteId: 256117 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
      company: "Joel Petty Architect",
    },
  ],

  intro: [
    "The barn keeps its red siding, stone piers and lane of mature trees, and it is shot from the end of the drive so you arrive the way a visitor does. Inside, the original timber frame was left exposed and the rooms built around it.",
    "The architect's best moves are the stair — a black spiral that winds up through the frame — and the timber-lined great room with its stone fireplace, both photographed wide enough to show the old structure overhead.",
  ],

  images: [
    image("main", "01-drive.jpg", "The barn at the end of its drive"),
    image("main", "02-barn.jpg", "The barn house in red and stone"),
    image("main", "03-porch.jpg", "The covered porch"),
    image("main", "04-entry-hall.jpg", "The entry hall under old beams"),
    image("main", "05-great-room.jpg", "The great room under the timber frame"),
    image("main", "06-fireplace.jpg", "The stone fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen in sage"),
    image("main", "08-spiral-stair.jpg", "The black spiral stair"),
    image("main", "09-stair-from-above.jpg", "Looking down the spiral stair"),
    image("main", "10-bath.jpg", "A bath with a blue vanity"),
  ],
};
