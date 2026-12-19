import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/princeton-projects-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/princeton-projects-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/princeton-projects-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "princeton-projects-ford-3",
  title: "Princeton Projects — Ford 3 Architects",
  description:
    "Work in and around Princeton by Ford 3 Architects — a bank branch, a pavilion under construction and a pair of residential projects.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-18",
      source: { system: "hdphotohub", siteId: 898863 },
    },
    {
      id: "s789281",
      label: "November 2022",
      date: "2022-11-11",
      source: { system: "hdphotohub", siteId: 789281 },
    },
    {
      id: "s789273",
      label: "November 2022",
      date: "2022-11-11",
      source: { system: "hdphotohub", siteId: 789273 },
    },
    {
      id: "s251842",
      label: "April 2021",
      date: "2021-04-30",
      source: { system: "hdphotohub", siteId: 251842 },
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
    "A run of Princeton-area jobs photographed for the firm: a new bank branch, a steel pavilion going up, and finished residential interiors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Princeton Projects — Ford 3 Architects — photo 1"),
    image("main", "02-photo-02.jpg", "Princeton Projects — Ford 3 Architects — photo 2"),
    image("main", "03-photo-03.jpg", "Princeton Projects — Ford 3 Architects — photo 3"),
    image("main", "04-photo-04.jpg", "Princeton Projects — Ford 3 Architects — photo 4"),
    image("main", "05-photo-05.jpg", "Princeton Projects — Ford 3 Architects — photo 5"),
    image("main", "06-photo-06.jpg", "Princeton Projects — Ford 3 Architects — photo 6"),
    image("s789281", "01-photo-01.jpg", "Princeton Projects — Ford 3 Architects — photo 1"),
    image("s789281", "02-photo-02.jpg", "Princeton Projects — Ford 3 Architects — photo 2"),
    image("s789281", "03-photo-03.jpg", "Princeton Projects — Ford 3 Architects — photo 3"),
    image("s789281", "04-photo-04.jpg", "Princeton Projects — Ford 3 Architects — photo 4"),
    image("s789281", "05-photo-05.jpg", "Princeton Projects — Ford 3 Architects — photo 5"),
    image("s789281", "06-photo-06.jpg", "Princeton Projects — Ford 3 Architects — photo 6"),
    image("s789273", "01-photo-01.jpg", "Princeton Projects — Ford 3 Architects — photo 1"),
    image("s789273", "02-photo-02.jpg", "Princeton Projects — Ford 3 Architects — photo 2"),
    image("s789273", "03-photo-03.jpg", "Princeton Projects — Ford 3 Architects — photo 3"),
    image("s789273", "04-photo-04.jpg", "Princeton Projects — Ford 3 Architects — photo 4"),
    image("s789273", "05-photo-05.jpg", "Princeton Projects — Ford 3 Architects — photo 5"),
    image("s789273", "06-photo-06.jpg", "Princeton Projects — Ford 3 Architects — photo 6"),
    image("s251842", "01-photo-01.jpg", "Princeton Projects — Ford 3 Architects — photo 1"),
    image("s251842", "02-photo-02.jpg", "Princeton Projects — Ford 3 Architects — photo 2"),
    image("s251842", "03-photo-03.jpg", "Princeton Projects — Ford 3 Architects — photo 3"),
    image("s251842", "04-photo-04.jpg", "Princeton Projects — Ford 3 Architects — photo 4"),
    image("s251842", "05-photo-05.jpg", "Princeton Projects — Ford 3 Architects — photo 5"),
    image("s251842", "06-photo-06.jpg", "Princeton Projects — Ford 3 Architects — photo 6"),
  ],
};
