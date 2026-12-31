import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-mountain-view-dr-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-mountain-view-dr-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-mountain-view-dr-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-mountain-view-dr-chester",
  title: "20 Mountain View Dr, Chester",
  description:
    "Real estate photography of 20 Mountain View Dr, a yellow colonial with a pool and terraced gardens in Chester, NJ, listed by Jon Buryk and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-26",
      source: { system: "hdphotohub", siteId: 329170 },
    },
  ],

  address: "20 Mountain View Dr, Chester, NJ",
  locality: "Chester, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jon Buryk",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Chester listing in July 2021. The photos show a sunny yellow colonial behind a striped lawn, a wood kitchen with double ovens, a bath with a soaking tub, stone garden steps and an in-ground pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow colonial behind a freshly striped lawn"),
    image("main", "02-photo-02.jpg", "Bathroom with a soaking tub and wood vanity"),
    image("main", "03-photo-03.jpg", "Bedroom with a coral bedspread and ceiling fan"),
    image("main", "04-photo-04.jpg", "Bedroom with built-in bookcases and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and double wall ovens"),
    image("main", "06-photo-06.jpg", "Entry with a console table and oriental rug"),
    image("main", "07-photo-07.jpg", "Stone steps beneath a garden arbor"),
    image("main", "08-photo-08.jpg", "In-ground pool beyond the lawn and trees"),
  ],
};
