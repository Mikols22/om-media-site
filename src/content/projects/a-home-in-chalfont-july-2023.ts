import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-july-2023",
  title: "A Bright New-Build Colonial — Chalfont",
  description:
    "Photography of a newly finished colonial home on an open lot in Chalfont, PA, with a navy kitchen island and bright open rooms, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-26",
      source: { system: "hdphotohub", siteId: 1053357 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont home in July 2023.",
    "The photos show a stately colonial with a long driveway, light-filled open rooms with grey plank floors, a white kitchen with a navy island and a spacious lower level ready to finish.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home with long driveway on an open green lot"),
    image("main", "02-photo-02.jpg", "Open family room with fireplace and windows to the yard"),
    image("main", "03-photo-03.jpg", "Foyer with white staircase and dark handrail"),
    image("main", "04-photo-04.jpg", "White kitchen with navy island and stainless appliances"),
    image("main", "05-photo-05.jpg", "Mudroom with white cubbies, bench and utility sink"),
    image("main", "06-photo-06.jpg", "Bedroom with ceiling fan and grey plank flooring"),
    image("main", "07-photo-07.jpg", "Bright bedroom with large windows overlooking trees"),
    image("main", "08-photo-08.jpg", "Spacious unfinished lower level with high ceilings"),
  ],
};
