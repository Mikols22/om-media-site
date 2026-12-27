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
  title: "Modern Offices and a Robotics Lab — Ford 3 Architects",
  description:
    "Architectural photography of modern office and lab fit-outs in Philadelphia, PA, designed by Ford 3 Architects and photographed by OM Media.",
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
    "OM Media photographed these Ford 3 Architects interiors in March and December 2022.",
    "The photos show open workspaces with colourful accent walls, a robotics lab, a café with patterned seating and conference rooms with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Open office with a lime-green accent wall and workstations"),
    image("main", "02-photo-02.jpg", "Workspace with desks and carpet tiles"),
    image("main", "03-photo-03.jpg", "Robotics lab with a robotic arm on a workbench"),
    image("main", "04-photo-04.jpg", "Office with a mint-green accent wall and a desk"),
    image("main", "05-photo-05.jpg", "Lab with exposed ceilings and blue storage bins"),
    image("main", "06-photo-06.jpg", "Restroom with tile walls and partitions"),
    image("main", "07-photo-07.jpg", "Exterior detail of the building's brick and metal facade"),
    image("main", "08-photo-08.jpg", "Office interior"),
    image("s503676", "01-photo-01.jpg", "Café with dark cabinetry, a long counter and stools"),
    image("s503676", "02-photo-02.jpg", "Café seating with a colourful patterned banquette"),
    image("s503676", "03-photo-03.jpg", "Kitchen counter with a sink and blue backsplash"),
    image("s503676", "04-photo-04.jpg", "Café tables with blue chairs beneath a patterned ceiling"),
    image("s503676", "05-photo-05.jpg", "Conference room with a red rug and city view"),
    image("s503676", "06-photo-06.jpg", "Office with a light-blue wall and a desk by the window"),
    image("s503676", "07-photo-07.jpg", "Office with a blue accent wall and wood desk"),
    image("s503676", "08-photo-08.jpg", "Café with dark cabinets and a long table"),
  ],
};
