import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-september-2023-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-september-2023-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-september-2023-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-september-2023-2",
  title: "A Gracious Stucco Colonial — Philadelphia",
  description:
    "Photography of a gracious stucco colonial with a fireplace family room, a stone patio and a custom mudroom in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-13",
      source: { system: "hdphotohub", siteId: 1132111 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia home in September 2023.",
    "The photos show a stucco colonial on a green lawn, a flagstone patio under mature trees, a family room with a fireplace and leather sofas, a white kitchen with a dark island, a bright stair landing and a mudroom with built-in lockers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stucco colonial on a green lawn with mature trees"),
    image("main", "02-photo-02.jpg", "Flagstone patio with seating under leafy trees"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace, leather sofas and wood floors"),
    image("main", "04-photo-04.jpg", "White kitchen with a dark island and pendant lights"),
    image("main", "05-photo-05.jpg", "Powder room with a pedestal sink"),
    image("main", "06-photo-06.jpg", "Stair landing with white railings and windows"),
    image("main", "07-photo-07.jpg", "Bathroom with a tub and radiator"),
    image("main", "08-photo-08.jpg", "Mudroom with built-in lockers and a wood bench"),
  ],
};
