import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/186-lambert-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/186-lambert-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/186-lambert-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "186-lambert-dr-princeton",
  title: "186 Lambert Dr, Princeton",
  description:
    "A stone-and-clapboard cape on a wooded lot in Princeton beside a golf course, with a sunroom and big windows onto the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-06",
      source: { system: "hdphotohub", siteId: 2725906 },
    },
  ],

  address: "186 Lambert Dr, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The setting is the surprise: from the air the house sits right against the fairways of a golf course. Inside, the rooms are open and full of daylight — a sunroom under skylights, a living room and family room each with a fireplace, and a red Dutch door at the stone entry that sets the tone.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across the lawn"),
    image("main", "02-front-door.jpg", "The red Dutch door in the stone entry"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-sunroom.jpg", "The sunroom under skylights"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The family room"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-aerial.jpg", "The house and the golf course beyond from the air"),
  ],
};
