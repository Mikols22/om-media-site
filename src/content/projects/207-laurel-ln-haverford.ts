import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/207-laurel-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/207-laurel-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/207-laurel-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "207-laurel-ln-haverford",
  title: "207 Laurel Ln, Haverford",
  description:
    "A stone house in Haverford with a turret, a glass conservatory, formal gardens, a striped garden pavilion and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-05",
      source: { system: "hdphotohub", siteId: 2168043 },
    },
  ],

  address: "207 Laurel Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The gardens are a big part of this listing — a motor court ringed with clipped boxwood, a pool framed in hedges, and a striped canvas pavilion for dining outside. Inside, the rooms are soft and light, with a conservatory full of plants and a primary suite with its own fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its courtyard"),
    image("main", "02-entrance.jpg", "The arched entrance under the ivy"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-conservatory.jpg", "The conservatory"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-stair.jpg", "The stair"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-pavilion.jpg", "The garden pavilion"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
