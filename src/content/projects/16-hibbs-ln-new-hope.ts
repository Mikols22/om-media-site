import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-hibbs-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-hibbs-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-hibbs-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-hibbs-ln-new-hope",
  title: "16 Hibbs Ln, New Hope",
  description:
    "A brick colonial in New Hope with a resort back yard — a freeform pool with a diving rock, an outdoor fireplace and kitchen, and a covered deck.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-03",
      source: { system: "hdphotohub", siteId: 1446025 },
    },
  ],

  address: "16 Hibbs Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Shot by day and at dusk, when the pool, the outdoor fireplace and the brick front all light up. Inside, a white kitchen with brass and blue accents, a family room with a stone fireplace, and a finished lower level.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The brick house at dusk"),
    image("main", "02-drive.jpg", "The house from the drive"),
    image("main", "03-stair.jpg", "The curving stair"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room and stone fireplace"),
    image("main", "07-porch.jpg", "The covered deck"),
    image("main", "08-outdoor-fireplace.jpg", "The outdoor fireplace"),
    image("main", "09-pool.jpg", "The pool at dusk"),
    image("main", "10-lower-level.jpg", "The finished lower level"),
  ],
};
