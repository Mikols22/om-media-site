import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/penn-law-school-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/penn-law-school-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/penn-law-school-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "penn-law-school-ford-3",
  title: "Penn Carey Law — Ford 3 Architects",
  description:
    "Renovated spaces at Penn Carey Law in Philadelphia, designed by Ford 3 Architects.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-01",
      source: { system: "hdphotohub", siteId: 1110152 },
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
    "A university renovation: the restored brick and limestone front, panelled entrance halls and new open study spaces with exposed services overhead.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Penn Carey Law — Ford 3 Architects — photo 1"),
    image("main", "02-photo-02.jpg", "Penn Carey Law — Ford 3 Architects — photo 2"),
    image("main", "03-photo-03.jpg", "Penn Carey Law — Ford 3 Architects — photo 3"),
    image("main", "04-photo-04.jpg", "Penn Carey Law — Ford 3 Architects — photo 4"),
    image("main", "05-photo-05.jpg", "Penn Carey Law — Ford 3 Architects — photo 5"),
    image("main", "06-photo-06.jpg", "Penn Carey Law — Ford 3 Architects — photo 6"),
    image("main", "07-photo-07.jpg", "Penn Carey Law — Ford 3 Architects — photo 7"),
    image("main", "08-photo-08.jpg", "Penn Carey Law — Ford 3 Architects — photo 8"),
  ],
};
