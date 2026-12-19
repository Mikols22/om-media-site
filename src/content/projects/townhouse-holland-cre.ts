import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhouse-holland-cre";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhouse-holland-cre/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhouse-holland-cre.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhouse-holland-cre",
  title: "A Townhouse — Holland",
  description:
    "A renovated townhouse in Holland by CRE Development.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-21",
      source: { system: "hdphotohub", siteId: 1367248 },
    },
  ],

  locality: "Holland, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "CRE Development",
      role: "Developer",
    },
  ],

  intro: [
    "A full refresh of a two-storey townhouse: new floors, kitchen and baths, and a fenced patio garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Townhouse — Holland — photo 1"),
    image("main", "02-photo-02.jpg", "A Townhouse — Holland — photo 2"),
    image("main", "03-photo-03.jpg", "A Townhouse — Holland — photo 3"),
    image("main", "04-photo-04.jpg", "A Townhouse — Holland — photo 4"),
    image("main", "05-photo-05.jpg", "A Townhouse — Holland — photo 5"),
    image("main", "06-photo-06.jpg", "A Townhouse — Holland — photo 6"),
    image("main", "07-photo-07.jpg", "A Townhouse — Holland — photo 7"),
    image("main", "08-photo-08.jpg", "A Townhouse — Holland — photo 8"),
  ],
};
