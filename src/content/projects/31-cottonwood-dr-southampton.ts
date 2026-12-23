import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-cottonwood-dr-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-cottonwood-dr-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-cottonwood-dr-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-cottonwood-dr-southampton",
  title: "31 Cottonwood Dr, Southampton",
  description:
    "Real estate photography of 31 Cottonwood Dr, a two-story home with a bright kitchen and a rear deck in Southampton, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-16",
      source: { system: "hdphotohub", siteId: 1424189 },
    },
  ],

  address: "31 Cottonwood Dr, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 31 Cottonwood Dr in April 2024.",
    "The photos show a two-story home with a spring lawn, a white kitchen with stainless appliances, warm-toned rooms with wood floors, a white staircase and a multi-level rear deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a driveway and flowering tree"),
    image("main", "02-photo-02.jpg", "Open room with a chandelier and wood floors"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Room with peach walls and a window"),
    image("main", "05-photo-05.jpg", "Room with peach walls, wood floors and a ceiling fan"),
    image("main", "06-photo-06.jpg", "White staircase in a bright room"),
    image("main", "07-photo-07.jpg", "Rear of the home with a multi-level deck"),
    image("main", "08-photo-08.jpg", "Living room with a white sofa and ceiling fan"),
  ],
};
