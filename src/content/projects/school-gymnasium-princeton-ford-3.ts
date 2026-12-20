import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/school-gymnasium-princeton-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/school-gymnasium-princeton-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/school-gymnasium-princeton-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "school-gymnasium-princeton-ford-3",
  title: "A School Gymnasium — Princeton",
  description:
    "Architectural photography of a school gymnasium and campus spaces in Princeton, NJ, designed by Ford 3 Architects.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-17",
      source: { system: "hdphotohub", siteId: 2754406 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this school project for Ford 3 Architects.",
    "A timber-trussed gym, fitness room, stone corridors and bright classrooms show how the architects brought new life to the campus.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gymnasium under timber trusses with a basketball court"),
    image("main", "02-photo-02.jpg", "Gym with arched windows and blue padding"),
    image("main", "03-photo-03.jpg", "Locker room shower"),
    image("main", "04-photo-04.jpg", "Fitness room with equipment"),
    image("main", "05-photo-05.jpg", "Stone corridor with wood doors"),
    image("main", "06-photo-06.jpg", "Hall with arched windows"),
    image("main", "07-photo-07.jpg", "Bright classroom with desks"),
    image("main", "08-photo-08.jpg", "Common room with tables"),
  ],
};
