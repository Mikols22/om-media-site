import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/648-creighton-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/648-creighton-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/648-creighton-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "648-creighton-rd-villanova",
  title: "648 Creighton Rd, Villanova",
  description:
    "A stone Normandy manor in Villanova — slate turrets, a formal garden allée with a water rill, and grand rooms behind a curving stair.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-26",
      source: { system: "hdphotohub", siteId: 2546401 },
    },
  ],

  address: "648 Creighton Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is grand and the gardens grander, so the set spends time outside: the turreted front at dusk, a long allée with a water rill down the middle, and terraces lit at night. Inside, a curving stair in a round foyer leads to formal rooms finished with real care.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone manor at dusk"),
    image("main", "02-turret.jpg", "The turret and entrance at dusk"),
    image("main", "03-aerial.jpg", "The house and gardens from above"),
    image("main", "04-front.jpg", "The front court"),
    image("main", "05-garden-allee.jpg", "The garden allée and its water rill"),
    image("main", "06-terrace.jpg", "The terrace lit at night"),
    image("main", "07-foyer.jpg", "The foyer and its curving stair"),
    image("main", "08-dining.jpg", "The dining room"),
    image("main", "09-living-room.jpg", "The living room"),
    image("main", "10-garden-room.jpg", "The garden room and its stone fireplace"),
  ],
};
