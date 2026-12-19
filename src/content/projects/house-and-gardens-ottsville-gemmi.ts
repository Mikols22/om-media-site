import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-and-gardens-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-and-gardens-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-and-gardens-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-and-gardens-ottsville-gemmi",
  title: "A House & Gardens — Ottsville",
  description:
    "A Gemmi Construction house in Ottsville set in a landscape of ponds, boulders and pavilions — shot in autumn, at Christmas, and on a summer evening.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-12-20",
      source: { system: "hdphotohub", siteId: 439493 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Interior photography", "Landscape photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "The property is as much landscape as house: a natural pond with a dock, boulder streams, a timber pavilion, a long pool. The best of it was taken on a summer evening with the low sun through the trees, and from the air, which shows how the house, the water and the gardens were planned together.",
    "Inside, the builder's work is a white kitchen with a big island, a vaulted great room with a stone fireplace — photographed at Christmas with the tree up — and a lower level with a bar and a screening room.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house, pool and pond from the air"),
    image("main", "02-pond.jpg", "The house across the pond at sunset"),
    image("main", "03-pool-aerial.jpg", "The pool and terrace from above"),
    image("main", "04-pavilion.jpg", "The timber pavilion"),
    image("main", "05-stream.jpg", "A boulder stream"),
    image("main", "06-pool.jpg", "The long pool at dusk"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-great-room.jpg", "The vaulted great room at Christmas"),
    image("main", "09-bar.jpg", "The lower-level bar"),
    image("main", "10-cinema.jpg", "The screening room"),
    image("main", "11-courtyard.jpg", "The covered courtyard at the entrance"),
  ],
};
