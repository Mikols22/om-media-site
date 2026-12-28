import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/green-kitchen-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/green-kitchen-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/green-kitchen-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "green-kitchen-ottsville-gemmi",
  title: "A Sage Farmhouse Kitchen — Ottsville",
  description:
    "Interior photography of a farmhouse kitchen with a sage island, reclaimed wood and a library-style dining room in Ottsville, PA, built by Gemmi Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-24",
      source: { system: "hdphotohub", siteId: 598893 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Ottsville kitchen by Gemmi Construction in June 2022.",
    "The photos show a library-like dining room with built-in shelving, a sage-green kitchen island with bar stools, crown detailing, a professional range with a subway tile backsplash and reclaimed wood finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with built-in bookshelves and French doors"),
    image("main", "02-photo-02.jpg", "Sage-green kitchen island with bar stools"),
    image("main", "03-photo-03.jpg", "Detail of green cabinet crown moulding"),
    image("main", "04-photo-04.jpg", "French doors with green trim"),
    image("main", "05-photo-05.jpg", "Built-in stainless refrigerator in green cabinetry"),
    image("main", "06-photo-06.jpg", "Professional range with a subway tile backsplash"),
    image("main", "07-photo-07.jpg", "Bar seating at the end of the green island"),
    image("main", "08-photo-08.jpg", "Close-up of reclaimed wood planks"),
  ],
};
