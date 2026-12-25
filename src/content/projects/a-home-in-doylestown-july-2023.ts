import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-july-2023",
  title: "A Stone-Front Colonial with a Sunny Balcony — Doylestown",
  description:
    "Photography of a stone-front colonial with a two-car garage, hardwood floors and a balcony overlooking the trees in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-11",
      source: { system: "hdphotohub", siteId: 1045656 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in July 2023.",
    "The photos show a fieldstone façade on a broad lawn, bright rooms with hardwood floors, a double vanity bath, a tiled balcony and airy bedrooms under dormer ceilings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial with two-car garage and front walk"),
    image("main", "02-photo-02.jpg", "Rear of the home with decks on a wide green lawn"),
    image("main", "03-photo-03.jpg", "Dining room with chandelier and hardwood floor"),
    image("main", "04-photo-04.jpg", "Bathroom with double vanity and wood cabinetry"),
    image("main", "05-photo-05.jpg", "Bedroom with dormer window and ceiling fan"),
    image("main", "06-photo-06.jpg", "Tiled balcony with railing overlooking the trees"),
    image("main", "07-photo-07.jpg", "Bedroom with ceiling fan and three windows"),
    image("main", "08-photo-08.jpg", "Bedroom under a sloped ceiling with wall-mounted TV"),
  ],
};
