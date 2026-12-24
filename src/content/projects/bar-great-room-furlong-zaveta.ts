import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bar-great-room-furlong-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bar-great-room-furlong-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bar-great-room-furlong-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bar-great-room-furlong-zaveta",
  title: "A Bar and Great Room — Furlong",
  description:
    "Interior and exterior photography of a custom home in Furlong, PA, by Zaveta Custom Homes, with a large kitchen island, a sweeping staircase and a stone outdoor fireplace, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-06",
      source: { system: "hdphotohub", siteId: 1107046 },
    },
  ],

  locality: "Furlong, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Furlong home for Zaveta Custom Homes in October 2023.",
    "The photos show a sweeping open staircase, a white kitchen with a large wood island and professional range, a stone outdoor fireplace and the home's rear elevation above landscaped gardens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Tall entry with an open staircase"),
    image("main", "02-photo-02.jpg", "White kitchen with a large wood island and bar stools"),
    image("main", "03-photo-03.jpg", "Staircase with dark treads and white balusters"),
    image("main", "04-photo-04.jpg", "Kitchen range with a stainless hood and white cabinets"),
    image("main", "05-photo-05.jpg", "Staircase rising through the two-storey entry"),
    image("main", "06-photo-06.jpg", "Stone outdoor fireplace with a gravel patio"),
    image("main", "07-photo-07.jpg", "Rear of the home above a pool and gardens"),
    image("main", "08-photo-08.jpg", "Side of the home with landscaped beds"),
  ],
};
