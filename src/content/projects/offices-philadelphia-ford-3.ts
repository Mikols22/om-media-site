import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/offices-philadelphia-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/offices-philadelphia-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/offices-philadelphia-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "offices-philadelphia-ford-3",
  title: "Offices — Ford 3 Architects",
  description:
    "Office and lab fit-outs in Philadelphia designed by Ford 3 Architects — open workspaces, meeting rooms and a robotics lab.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-27",
      source: { system: "hdphotohub", siteId: 801471 },
    },
    {
      id: "s503676",
      label: "March 2022",
      date: "2022-03-10",
      source: { system: "hdphotohub", siteId: 503676 },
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
    "Two University City projects: an open-plan office with glass meeting rooms, and a research space fitted for robotics work.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Offices — Ford 3 Architects — photo 1"),
    image("main", "02-photo-02.jpg", "Offices — Ford 3 Architects — photo 2"),
    image("main", "03-photo-03.jpg", "Offices — Ford 3 Architects — photo 3"),
    image("main", "04-photo-04.jpg", "Offices — Ford 3 Architects — photo 4"),
    image("main", "05-photo-05.jpg", "Offices — Ford 3 Architects — photo 5"),
    image("main", "06-photo-06.jpg", "Offices — Ford 3 Architects — photo 6"),
    image("main", "07-photo-07.jpg", "Offices — Ford 3 Architects — photo 7"),
    image("main", "08-photo-08.jpg", "Offices — Ford 3 Architects — photo 8"),
    image("s503676", "01-photo-01.jpg", "Offices — Ford 3 Architects — photo 1"),
    image("s503676", "02-photo-02.jpg", "Offices — Ford 3 Architects — photo 2"),
    image("s503676", "03-photo-03.jpg", "Offices — Ford 3 Architects — photo 3"),
    image("s503676", "04-photo-04.jpg", "Offices — Ford 3 Architects — photo 4"),
    image("s503676", "05-photo-05.jpg", "Offices — Ford 3 Architects — photo 5"),
    image("s503676", "06-photo-06.jpg", "Offices — Ford 3 Architects — photo 6"),
    image("s503676", "07-photo-07.jpg", "Offices — Ford 3 Architects — photo 7"),
    image("s503676", "08-photo-08.jpg", "Offices — Ford 3 Architects — photo 8"),
  ],
};
