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
    "20 Primrose Ln in Basking Ridge — listing photography for Jon Buryk, May 2021.",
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
    "Photographed for Jon Buryk's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "20 Primrose Ln, Basking Ridge — photo 1"),
    image("main", "02-photo-02.jpg", "20 Primrose Ln, Basking Ridge — photo 2"),
    image("main", "03-photo-03.jpg", "20 Primrose Ln, Basking Ridge — photo 3"),
    image("main", "04-photo-04.jpg", "20 Primrose Ln, Basking Ridge — photo 4"),
    image("main", "05-photo-05.jpg", "20 Primrose Ln, Basking Ridge — photo 5"),
    image("main", "06-photo-06.jpg", "20 Primrose Ln, Basking Ridge — photo 6"),
    image("main", "07-photo-07.jpg", "20 Primrose Ln, Basking Ridge — photo 7"),
    image("main", "08-photo-08.jpg", "20 Primrose Ln, Basking Ridge — photo 8"),
  ],
};
