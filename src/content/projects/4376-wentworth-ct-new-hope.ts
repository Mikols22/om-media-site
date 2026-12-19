import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4376-wentworth-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4376-wentworth-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4376-wentworth-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4376-wentworth-ct-new-hope",
  title: "4376 Wentworth Ct, New Hope",
  description:
    "A brick-front colonial in New Hope with a curving stair, a stone-fireplace family room, a finished lower level and a patio with an outdoor kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-31",
      source: { system: "hdphotohub", siteId: 1187868 },
    },
  ],

  address: "4376 Wentworth Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house styled bright and comfortable: a curving stair in a two-storey foyer, a white kitchen opening to a family room with a stone fireplace, a finished lower level, and a patio with an outdoor kitchen under the trees.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick-front colonial"),
    image("main", "02-rear.jpg", "The back of the house and patio"),
    image("main", "03-patio.jpg", "The patio and outdoor kitchen"),
    image("main", "04-foyer.jpg", "The foyer and curving stair"),
    image("main", "05-study.jpg", "The study"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-family-room.jpg", "The family room and stone fireplace"),
    image("main", "09-lower-level.jpg", "The finished lower level"),
    image("main", "10-primary-bedroom.jpg", "The primary bedroom"),
  ],
};
