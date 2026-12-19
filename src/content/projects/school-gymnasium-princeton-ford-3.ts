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
    "A renovated school gymnasium and support spaces in Princeton by Ford 3 Architects — timber trusses, blue walls and a new stair.",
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
    "The timber-roofed gym is the star, with the locker room, stair and cafeteria following.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A School Gymnasium — Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "A School Gymnasium — Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "A School Gymnasium — Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "A School Gymnasium — Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "A School Gymnasium — Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "A School Gymnasium — Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "A School Gymnasium — Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "A School Gymnasium — Princeton — photo 8"),
  ],
};
