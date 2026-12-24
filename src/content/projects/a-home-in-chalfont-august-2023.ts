import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-august-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-august-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-august-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-august-2023",
  title: "A Storybook Garden Home — Chalfont",
  description:
    "Photography of a storybook brick home with lush gardens, a sunroom and a canopy bedroom in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-18",
      source: { system: "hdphotohub", siteId: 1076542 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont home in August 2023.",
    "The photos show a brick home on a green lawn, a garden path to a red door, a family room with wood floors and leather sofas, a bedroom with a black canopy bed, a sunroom wrapped in windows and an unfinished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home on a green lawn among trees"),
    image("main", "02-photo-02.jpg", "Garden path leading to a red door"),
    image("main", "03-photo-03.jpg", "Family room with wood floors and leather sofas"),
    image("main", "04-photo-04.jpg", "Kitchen corner with a white refrigerator"),
    image("main", "05-photo-05.jpg", "Bedroom with a black canopy bed"),
    image("main", "06-photo-06.jpg", "Bedroom with a white bed and wood floors"),
    image("main", "07-photo-07.jpg", "Sunroom with white sofas and many windows"),
    image("main", "08-photo-08.jpg", "Unfinished lower level with storage"),
  ],
};
