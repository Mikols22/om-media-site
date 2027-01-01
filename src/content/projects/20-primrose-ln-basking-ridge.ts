import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-primrose-ln-basking-ridge";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-primrose-ln-basking-ridge/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-primrose-ln-basking-ridge.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-primrose-ln-basking-ridge",
  title: "20 Primrose Ln, Basking Ridge",
  description:
    "Real estate photography of 20 Primrose Ln, a colonial with a large wooded backyard, deck and island kitchen in Basking Ridge, NJ, listed by Jon Buryk.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-27",
      source: { system: "hdphotohub", siteId: 270220 },
    },
  ],

  address: "20 Primrose Ln, Basking Ridge, NJ",
  locality: "Basking Ridge, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jon Buryk",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 20 Primrose Ln in Basking Ridge in May 2021.",
    "An aerial of the home among trees, sunny rooms with hardwood floors, a maple kitchen with an island and a backyard with a playset stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial of the colonial on a wooded lot with a curving drive"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a bay window"),
    image("main", "03-photo-03.jpg", "Open room with hardwood floors and white doors"),
    image("main", "04-photo-04.jpg", "Bright room with hardwood floors and windows on two sides"),
    image("main", "05-photo-05.jpg", "Bedroom with an iron bed frame"),
    image("main", "06-photo-06.jpg", "Kitchen with maple cabinets, an island and an arched window"),
    image("main", "07-photo-07.jpg", "Deck with seating off the rear of the home"),
    image("main", "08-photo-08.jpg", "Backyard lawn with a wooden playset and mature trees"),
  ],
};
