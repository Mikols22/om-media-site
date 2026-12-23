import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-drexel-hill-january-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-drexel-hill-january-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-drexel-hill-january-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-drexel-hill-january-2024",
  title: "A Classic Stone Colonial — Drexel Hill",
  description:
    "Real estate photography of a classic stone colonial with a red-counter kitchen in Drexel Hill, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-25",
      source: { system: "hdphotohub", siteId: 1283345 },
    },
  ],

  locality: "Drexel Hill, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Drexel Hill home in January 2024.",
    "The photos show a stone colonial with a front walk, a formal dining room, a wood staircase, a kitchen with red counters and wood cabinets, cozy bedrooms and a teal-accented bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone colonial with a front walk and shrubs"),
    image("main", "02-photo-02.jpg", "Dining room with a set table and chandelier"),
    image("main", "03-photo-03.jpg", "Entry with a wood staircase"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and red counters"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and wood furniture"),
    image("main", "06-photo-06.jpg", "Bathroom with a teal wall and dark vanity"),
    image("main", "07-photo-07.jpg", "Bedroom with lavender walls"),
    image("main", "08-photo-08.jpg", "Rear of the home and lawn"),
  ],
};
