import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-wynfield-ln-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-wynfield-ln-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-wynfield-ln-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-wynfield-ln-new-hope",
  title: "105 Wynfield Ln, New Hope",
  description:
    "A stone and clapboard house on a landscaped lot in New Hope — a sage-green library, a great room with a stone fireplace, and a lower level with a bar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-10",
      source: { system: "hdphotohub", siteId: 2490486 },
    },
  ],

  address: "105 Wynfield Ln, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big, light house on a beautifully planted lot. The rooms are styled simply so the architecture reads — a black fireplace in the dining room, built-ins in sage in the library, a great room under tall windows with a stone fireplace — and the lower level adds a bar and games room.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone and clapboard house across its lawn"),
    image("main", "02-entrance.jpg", "The arched stone entrance"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-dining.jpg", "The dining room and its black fireplace"),
    image("main", "05-library.jpg", "The library in sage built-ins"),
    image("main", "06-great-room.jpg", "The great room and stone fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-breakfast.jpg", "The breakfast room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-lower-level.jpg", "The lower-level bar"),
  ],
};
