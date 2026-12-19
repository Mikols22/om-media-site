import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1515-sugar-bottom-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1515-sugar-bottom-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1515-sugar-bottom-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1515-sugar-bottom-rd-furlong",
  title: "1515 Sugar Bottom Rd, Furlong",
  description:
    "A stone farmhouse on open land in Furlong — a kitchen with a stone arch, a pool and carriage house, and sunsets over the fields.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-10-29",
      source: { system: "hdphotohub", siteId: 1806315 },
    },
  ],

  address: "1515 Sugar Bottom Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic stone farmhouse photographed twice in a day: in clean winter light for the rooms, and at sunset when the pool, the carriage house and the giant tree beside the house light up against the sky. Inside, stone walls, beams and a kitchen under a stone arch carry the age of the place.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone farmhouse"),
    image("main", "02-dusk.jpg", "The pool and carriage house at dusk"),
    image("main", "03-treehouse.jpg", "The house and its great tree at dusk"),
    image("main", "04-family-room.jpg", "The family room and stone fireplace"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen and its stone arch"),
    image("main", "08-lower-level.jpg", "The lower-level den"),
    image("main", "09-bedroom.jpg", "A bedroom"),
    image("main", "10-land.jpg", "The house across its land at dusk"),
  ],
};
