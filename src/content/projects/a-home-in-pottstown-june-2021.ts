import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pottstown-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pottstown-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pottstown-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pottstown-june-2021",
  title: "A Softly Staged Two-Story Home — Pottstown",
  description:
    "Photography of a beautifully staged Pottstown, PA home with a chandelier-lit dining room, airy living spaces and serene neutral bedrooms, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-02",
      source: { system: "hdphotohub", siteId: 285394 },
    },
  ],

  locality: "Pottstown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pottstown home in June 2021.",
    "A glass dining table under a crystal chandelier, a vaulted primary suite, a styled living room and calm tufted-headboard bedrooms stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with a glass table, upholstered chairs and a crystal chandelier"),
    image("main", "02-photo-02.jpg", "Open living space with light carpet and a ceiling fan"),
    image("main", "03-photo-03.jpg", "Vaulted primary bedroom with a sitting area"),
    image("main", "04-photo-04.jpg", "Living room with a light sofa and a modern TV console"),
    image("main", "05-photo-05.jpg", "Bedroom with a tufted headboard and two windows"),
    image("main", "06-photo-06.jpg", "Bedroom with a sunburst mirror and neutral bedding"),
    image("main", "07-photo-07.jpg", "Bedroom with a tufted headboard and a potted plant"),
  ],
};
