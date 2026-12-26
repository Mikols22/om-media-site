import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-world-trade-center";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-world-trade-center/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-world-trade-center.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-world-trade-center",
  title: "4 World Trade Center",
  description:
    "Commercial photography of amenity and office floors at 4 World Trade Center in New York, NY, for Silverstein Properties, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-14",
      source: { system: "hdphotohub", siteId: 864528 },
    },
  ],

  locality: "New York, NY",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Courtney Squicciarini",
      role: "Client",
      company: "Silverstein Properties",
    },
  ],

  intro: [
    "OM Media photographed these floors at 4 World Trade Center in February 2023.",
    "The photos show a welcoming reception, conference rooms, lounges and open workspaces, all set against floor-to-ceiling views of Lower Manhattan.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Reception area with armchairs and framed art"),
    image("main", "02-photo-02.jpg", "Meeting in a conference room with a city view"),
    image("main", "03-photo-03.jpg", "Conference room with a long white table and black chairs"),
    image("main", "04-photo-04.jpg", "Lounge and café area with wood tables"),
    image("main", "05-photo-05.jpg", "Lounge with people working and meeting"),
    image("main", "06-photo-06.jpg", "People meeting in a lounge with Manhattan views"),
    image("main", "07-photo-07.jpg", "Small meeting by the window high above the city"),
    image("main", "08-photo-08.jpg", "Open office floor with workstations and windows"),
  ],
};
