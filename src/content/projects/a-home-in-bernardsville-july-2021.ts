import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-bernardsville-july-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-bernardsville-july-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-bernardsville-july-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-bernardsville-july-2021",
  title: "A Sunny Ranch With a Pool — Bernardsville",
  description:
    "Real estate photography of a home with brick fireplaces, hardwood floors and an in-ground pool on wooded grounds in Bernardsville, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-23",
      source: { system: "hdphotohub", siteId: 321553 },
    },
  ],

  locality: "Bernardsville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Bernardsville home in July 2021. The photos show a home under tall shade trees, a white kitchen with an island, rooms with brick fireplaces and a pool surrounded by lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home set beneath tall shade trees"),
    image("main", "02-photo-02.jpg", "White kitchen with an island and pendant lights"),
    image("main", "03-photo-03.jpg", "Living room with a brick fireplace and columns"),
    image("main", "04-photo-04.jpg", "Room with a brick fireplace and French doors"),
    image("main", "05-photo-05.jpg", "Room with blue walls and a row of windows"),
    image("main", "06-photo-06.jpg", "Bedroom with carpet and white closet doors"),
    image("main", "07-photo-07.jpg", "Deck with a white railing overlooking the trees"),
    image("main", "08-photo-08.jpg", "In-ground pool with a patio and lawn"),
  ],
};
