import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jamison-october-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jamison-october-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jamison-october-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jamison-october-2023",
  title: "A Freshly Renovated Space — Jamison",
  description:
    "Photography of a freshly renovated building with bright white rooms and wood-look floors in Jamison, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-18",
      source: { system: "hdphotohub", siteId: 1182214 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jamison property in October 2023.",
    "The photos show a two-storey building with its own parking lot, a green lawn, and clean, newly finished white rooms with wood-look flooring and plenty of natural light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey building with an exterior staircase and a parking lot"),
    image("main", "02-photo-02.jpg", "Green lawn and trees beside the property"),
    image("main", "03-photo-03.jpg", "Bright white room with wood-look flooring and two windows"),
    image("main", "04-photo-04.jpg", "Utility room with a sink and new mechanical equipment"),
    image("main", "05-photo-05.jpg", "Empty room with white walls and a window"),
    image("main", "06-photo-06.jpg", "Room with a window and an open exterior door"),
    image("main", "07-photo-07.jpg", "Bright room with a window and a door to an outside staircase"),
    image("main", "08-photo-08.jpg", "Wide view of the property, parking and outbuildings under a blue sky"),
  ],
};
