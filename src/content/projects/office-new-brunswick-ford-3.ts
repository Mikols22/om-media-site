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
    "An office and training space in New Brunswick for Ford 3 Architects.",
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
    "Open workstations, glazed meeting rooms and a classroom, photographed bright and empty.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Office — New Brunswick — photo 1"),
    image("main", "02-photo-02.jpg", "An Office — New Brunswick — photo 2"),
    image("main", "03-photo-03.jpg", "An Office — New Brunswick — photo 3"),
    image("main", "04-photo-04.jpg", "An Office — New Brunswick — photo 4"),
    image("main", "05-photo-05.jpg", "An Office — New Brunswick — photo 5"),
    image("main", "06-photo-06.jpg", "An Office — New Brunswick — photo 6"),
    image("main", "07-photo-07.jpg", "An Office — New Brunswick — photo 7"),
    image("main", "08-photo-08.jpg", "An Office — New Brunswick — photo 8"),
  ],
};
