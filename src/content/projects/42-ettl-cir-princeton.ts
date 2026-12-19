import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-ettl-cir-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/42-ettl-cir-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/42-ettl-cir-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "42-ettl-cir-princeton",
  title: "42 Ettl Cir, Princeton",
  description:
    "A colonial in Princeton with a pool and pavilion, an outdoor kitchen, a library and a white kitchen with a marble island.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-05-16",
      source: { system: "hdphotohub", siteId: 955210 },
    },
  ],

  address: "42 Ettl Cir, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Botwood",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house with a strong outdoor side — a freeform pool, a pavilion, a patio with an outdoor kitchen — and inside a library with built-ins, a family room with a fireplace, and a big white kitchen.",
  ],

  images: [
    image("main", "01-front.jpg", "The colonial across its lawn"),
    image("main", "02-patio.jpg", "The patio and outdoor kitchen"),
    image("main", "03-pool.jpg", "The pool and pavilion"),
    image("main", "04-pool-wide.jpg", "The pool and the back of the house"),
    image("main", "05-foyer.jpg", "The foyer and stair"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-library.jpg", "The library"),
    image("main", "08-kitchen.jpg", "The kitchen and its marble island"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-lower-level.jpg", "The finished lower level"),
  ],
};
