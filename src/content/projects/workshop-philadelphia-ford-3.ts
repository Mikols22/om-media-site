import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/workshop-philadelphia-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/workshop-philadelphia-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/workshop-philadelphia-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "workshop-philadelphia-ford-3",
  title: "A Workshop and Studio — Ford 3 Architects",
  description:
    "Industrial workshop spaces in Philadelphia, photographed for Ford 3 Architects — foundry tools, benches and makers at work.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-20",
      source: { system: "hdphotohub", siteId: 1056798 },
    },
    {
      id: "s1031332",
      label: "June 2023",
      date: "2023-06-30",
      source: { system: "hdphotohub", siteId: 1031332 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "Working spaces rather than showrooms: a metal shop and a woodworking studio, photographed with the people who use them.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Workshop and Studio — Ford 3 Architects — photo 1"),
    image("main", "02-photo-02.jpg", "A Workshop and Studio — Ford 3 Architects — photo 2"),
    image("main", "03-photo-03.jpg", "A Workshop and Studio — Ford 3 Architects — photo 3"),
    image("main", "04-photo-04.jpg", "A Workshop and Studio — Ford 3 Architects — photo 4"),
    image("main", "05-photo-05.jpg", "A Workshop and Studio — Ford 3 Architects — photo 5"),
    image("main", "06-photo-06.jpg", "A Workshop and Studio — Ford 3 Architects — photo 6"),
    image("main", "07-photo-07.jpg", "A Workshop and Studio — Ford 3 Architects — photo 7"),
    image("main", "08-photo-08.jpg", "A Workshop and Studio — Ford 3 Architects — photo 8"),
    image("s1031332", "01-photo-01.jpg", "A Workshop and Studio — Ford 3 Architects — photo 1"),
    image("s1031332", "02-photo-02.jpg", "A Workshop and Studio — Ford 3 Architects — photo 2"),
    image("s1031332", "03-photo-03.jpg", "A Workshop and Studio — Ford 3 Architects — photo 3"),
    image("s1031332", "04-photo-04.jpg", "A Workshop and Studio — Ford 3 Architects — photo 4"),
    image("s1031332", "05-photo-05.jpg", "A Workshop and Studio — Ford 3 Architects — photo 5"),
    image("s1031332", "06-photo-06.jpg", "A Workshop and Studio — Ford 3 Architects — photo 6"),
    image("s1031332", "07-photo-07.jpg", "A Workshop and Studio — Ford 3 Architects — photo 7"),
    image("s1031332", "08-photo-08.jpg", "A Workshop and Studio — Ford 3 Architects — photo 8"),
  ],
};
