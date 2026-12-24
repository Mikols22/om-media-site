import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-new-brunswick-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-new-brunswick-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-new-brunswick-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-new-brunswick-ford-3",
  title: "An Office — New Brunswick",
  description:
    "Architectural photography of an office and training space in New Brunswick, NJ, designed by Ford 3 Architects and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-02",
      source: { system: "hdphotohub", siteId: 1077565 },
    },
  ],

  locality: "New Brunswick, NJ",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this New Brunswick office for Ford 3 Architects in August 2023.",
    "The photos show open workstations with red accents, private offices, a corridor with wood-framed doors, a training classroom, a conference room and a reception area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open office with grey cubicles and red accents"),
    image("main", "02-photo-02.jpg", "Workstations with red panels and glass offices"),
    image("main", "03-photo-03.jpg", "Office with a desk and grey cabinets"),
    image("main", "04-photo-04.jpg", "Office with a light wood desk"),
    image("main", "05-photo-05.jpg", "Corridor with wood-framed doors"),
    image("main", "06-photo-06.jpg", "Training classroom with desks and chairs"),
    image("main", "07-photo-07.jpg", "Conference room with a long table"),
    image("main", "08-photo-08.jpg", "Reception and workstation area"),
  ],
};
