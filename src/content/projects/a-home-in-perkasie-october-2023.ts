import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-october-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-october-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-october-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-october-2023",
  title: "A Bright Renovated Colonial — Perkasie",
  description:
    "Photography of a bright renovated colonial with a white kitchen and a sunroom in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-03",
      source: { system: "hdphotohub", siteId: 1158177 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in October 2023.",
    "The photos show a colonial with a brick lower level, open white rooms with grey plank floors, a white kitchen with a mosaic backsplash, a sunroom wrapped in windows and a wooded backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with yellow siding and a brick lower level"),
    image("main", "02-photo-02.jpg", "Bright room with white walls and grey plank floors"),
    image("main", "03-photo-03.jpg", "Open living space with a staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with dark counters and a mosaic backsplash"),
    image("main", "05-photo-05.jpg", "Room with a ceiling fan and windows"),
    image("main", "06-photo-06.jpg", "Hallway with white doors"),
    image("main", "07-photo-07.jpg", "Sunroom with windows on three sides and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Wooded backyard"),
  ],
};
