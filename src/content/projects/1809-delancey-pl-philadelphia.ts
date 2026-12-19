import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1809-delancey-pl-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1809-delancey-pl-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1809-delancey-pl-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmxnippom0003jv08nc5ywj5s. */
export const project: Project = {
  slug: "1809-delancey-pl-philadelphia",
  title: "1809 Delancey Pl, Philadelphia",
  description:
    "A Rittenhouse townhouse on Delancey Place — brick front, arched doorways and a formal dining room under a chandelier.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2026",
      date: "2026-12-15",
      source: { system: "crm", projectId: "cmxnippom0003jv08nc5ywj5s" },
    },
  ],

  address: "1809 Delancey Pl, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tom Dilsheimer",
      role: "Listing Agent",
      company: "Compass",
    },
  ],

  intro: [
    "Delancey Place is one of the quietest, best-kept streets in Center City, and this house fits it: brick, black shutters, a deep front door.",
    "Inside, the rooms are tall and formal, and the set follows them front to back.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1809 Delancey Pl, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1809 Delancey Pl, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1809 Delancey Pl, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1809 Delancey Pl, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1809 Delancey Pl, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1809 Delancey Pl, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1809 Delancey Pl, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1809 Delancey Pl, Philadelphia — photo 8"),
    image("main", "09-photo-09.jpg", "1809 Delancey Pl, Philadelphia — photo 9"),
    image("main", "10-photo-10.jpg", "1809 Delancey Pl, Philadelphia — photo 10"),
  ],
};
