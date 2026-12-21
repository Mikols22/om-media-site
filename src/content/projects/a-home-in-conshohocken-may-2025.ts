import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-conshohocken-may-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-conshohocken-may-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-conshohocken-may-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-conshohocken-may-2025",
  title: "A Fresh Twin Home with a Finished Lower Level — Conshohocken",
  description:
    "Real estate photography of a renovated twin home with a white kitchen, hardwood floors and a finished lower level with a bar in Conshohocken, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-02",
      source: { system: "hdphotohub", siteId: 2157159 },
    },
  ],

  locality: "Conshohocken, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Conshohocken home in May 2025.",
    "The photos show the classic front porch, a bright living room, a white kitchen with stainless appliances, hardwood-floored bedrooms and a finished lower level with a bar and stools.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Twin home with a front porch on a quiet street"),
    image("main", "02-photo-02.jpg", "Living room with a white sofa, staircase and wood floors"),
    image("main", "03-photo-03.jpg", "Dining area with a small table and white kitchen beyond"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and track lighting"),
    image("main", "05-photo-05.jpg", "Bedroom with hardwood floors and a single window"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors and white doors"),
    image("main", "07-photo-07.jpg", "Finished lower level with a bar, stools and black ceiling"),
    image("main", "08-photo-08.jpg", "Rear patio with a privacy fence"),
  ],
};
