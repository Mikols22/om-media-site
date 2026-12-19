import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/barn-restoration-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/barn-restoration-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/barn-restoration-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "barn-restoration-stockton",
  title: "A Barn Restoration — Stockton",
  description:
    "A Gemmi Construction restoration of a timber-frame barn in Stockton — red siding, a stone foundation, and the old frame left open inside.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-07-30",
      source: { system: "hdphotohub", siteId: 2417174 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography", "Detail photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A barn conversion is judged on what was kept. The timber frame, the stone foundation and the reclaimed boards are all original, and the set is shot to show them as structure rather than decoration — wide enough to read the bents and the loft, close enough to see the pegs and the saw marks.",
    "The new work is there too, but quietly: a spiral stair in steel and oak, glass doors set into the old openings, a games room in the stone-walled lower level. Outside, the barn is shot under the willows from both gable ends, because a building this size only reads in its setting.",
  ],

  images: [
    image("main", "01-barn.jpg", "The red barn under a willow"),
    image("main", "02-gable.jpg", "The gable end and its new glass doors"),
    image("main", "03-barns.jpg", "The barn and its outbuilding across the lawn"),
    image("main", "04-interior.jpg", "The main floor with the stair and glass doors"),
    image("main", "05-main-floor.jpg", "The main floor under the timber frame"),
    image("main", "06-loft.jpg", "The loft and the frame from above"),
    image("main", "07-stalls.jpg", "Reclaimed board partitions on the upper floor"),
    image("main", "08-spiral-stair.jpg", "The spiral stair from above"),
    image("main", "09-games-room.jpg", "Pool table in the stone-walled lower level"),
    image("main", "10-lower-level.jpg", "The lower level under its beams"),
  ],
};
