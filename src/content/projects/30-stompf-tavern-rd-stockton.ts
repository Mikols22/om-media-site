import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-stompf-tavern-rd-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-stompf-tavern-rd-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-stompf-tavern-rd-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-stompf-tavern-rd-stockton",
  title: "30 Stompf Tavern Rd, Stockton",
  description:
    "Real estate photography of 30 Stompf Tavern Rd, a home with a deck overlooking a broad lawn in Stockton, NJ, listed by Caryn Black and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-19",
      source: { system: "hdphotohub", siteId: 579729 },
    },
  ],

  address: "30 Stompf Tavern Rd, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 30 Stompf Tavern Rd in May 2022.",
    "The photos show the home among mature trees, a carved wood entry, a dining room with a chandelier, a farmhouse sink, a sitting room with a sofa and a deck with seating facing the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home among mature trees and lawn"),
    image("main", "02-photo-02.jpg", "Entry with a carved wood panel and garden view"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier and large windows"),
    image("main", "04-photo-04.jpg", "Farmhouse sink beneath a window"),
    image("main", "05-photo-05.jpg", "Bathroom with an orchid"),
    image("main", "06-photo-06.jpg", "Sitting room with a grey sofa"),
    image("main", "07-photo-07.jpg", "Deck overlooking the lawn and trees"),
    image("main", "08-photo-08.jpg", "Deck with lounge seating"),
  ],
};
